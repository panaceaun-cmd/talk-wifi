// Помощник Talk Wi-Fi для Windows: двигает мышь и нажимает клавиши, когда хозяин компьютера сам открыл доступ.
// Обычный режим: команды приходят от программы через stdin. Режим администратора: помощник поставлен хозяином (Windows спросила подтверждение),
// лежит в Program Files, запускается заданием Планировщика и слушает канал, доступный только этому пользователю и только с секретом. После срока сам себя удаляет.
using System; using System.Collections.Generic; using System.Diagnostics; using System.Drawing; using System.IO; using System.IO.Pipes; using System.Runtime.InteropServices;
using System.Security.AccessControl; using System.Security.Cryptography; using System.Security.Principal; using System.Text; using System.Threading; using System.Windows.Forms; using Microsoft.Win32;

[assembly: System.Reflection.AssemblyTitle("Talk Wi-Fi: remote control helper")]
[assembly: System.Reflection.AssemblyProduct("Talk Wi-Fi")]
[assembly: System.Reflection.AssemblyCompany("Panacea Universal")]
[assembly: System.Reflection.AssemblyVersion("1.0.0.0")]

static class TalkControl {
  const string TASK = "TalkWiFiControl";
  static readonly string Dir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), "Talk Wi-Fi Control");
  static readonly DateTime Epoch = new DateTime(1970, 1, 1, 0, 0, 0, DateTimeKind.Utc);
  static bool admin; static int sx, sy, sw, sh; static readonly object gate = new object();
  static readonly HashSet<int> keys = new HashSet<int>(); static readonly HashSet<int> btns = new HashSet<int>();

  [StructLayout(LayoutKind.Sequential)] struct MOUSEINPUT { public int dx, dy; public int data; public uint flags, time; public IntPtr extra; }
  [StructLayout(LayoutKind.Sequential)] struct KEYBDINPUT { public ushort vk, scan; public uint flags, time; public IntPtr extra; }
  [StructLayout(LayoutKind.Explicit)] struct U { [FieldOffset(0)] public MOUSEINPUT mi; [FieldOffset(0)] public KEYBDINPUT ki; }
  [StructLayout(LayoutKind.Sequential)] struct INPUT { public uint type; public U u; }
  [DllImport("user32.dll", SetLastError = true)] static extern uint SendInput(uint n, INPUT[] p, int size);
  [DllImport("user32.dll")] static extern int GetSystemMetrics(int i);
  [DllImport("user32.dll")] static extern uint MapVirtualKey(uint c, uint t);
  [DllImport("user32.dll")] static extern bool SetProcessDPIAware();
  [DllImport("user32.dll")] static extern bool SetProcessDpiAwarenessContext(IntPtr c);
  [DllImport("user32.dll")] static extern bool GetCursorPos(out Point p);

  [STAThread] static int Main(string[] a) {
    try { if (!SetProcessDpiAwarenessContext(new IntPtr(-4))) SetProcessDPIAware(); } catch { try { SetProcessDPIAware(); } catch { } }
    using (WindowsIdentity me = WindowsIdentity.GetCurrent()) admin = new WindowsPrincipal(me).IsInRole(WindowsBuiltInRole.Administrator);
    try {
      if (a.Length == 4 && a[0] == "--install") return Install(a[1], a[2], a[3]);
      if (a.Length == 1 && a[0] == "--remove") { Remove(); return 0; }
      if (a.Length == 1 && a[0] == "--serve") return Serve();
      Say(Console.Out, "hi " + (admin ? "1" : "0")); Read(Console.In, Console.Out); return 0;
    } catch (Exception e) { Console.Error.WriteLine(e.Message); try { File.WriteAllText(Path.Combine(Path.GetTempPath(), "TalkControl-error.txt"), e.ToString()); } catch { } return 1; } finally { Free(); }
  }
  static void Say(TextWriter w, string s) { lock (gate) { try { w.WriteLine(s); w.Flush(); } catch { } } }
  static double Now() { return (DateTime.UtcNow - Epoch).TotalSeconds; }

  // ---- установка с правами администратора ----
  static string said = "";
  static int Run(string f, string args) { using (Process p = Process.Start(new ProcessStartInfo(f, args) { UseShellExecute = false, CreateNoWindow = true, RedirectStandardError = true })) { said = p.StandardError.ReadToEnd().Trim(); p.WaitForExit(30000); return p.HasExited ? p.ExitCode : 1; } }
  /** Папку и помощника может менять только администратор: иначе любая программа хозяина подменила бы его и получила права администратора. */
  static void Lock() {
    SecurityIdentifier adm = new SecurityIdentifier(WellKnownSidType.BuiltinAdministratorsSid, null); InheritanceFlags inh = InheritanceFlags.ContainerInherit | InheritanceFlags.ObjectInherit; DirectorySecurity d = new DirectorySecurity(); d.SetAccessRuleProtection(true, false); d.SetOwner(adm);
    foreach (WellKnownSidType w in new WellKnownSidType[] { WellKnownSidType.BuiltinAdministratorsSid, WellKnownSidType.LocalSystemSid }) d.AddAccessRule(new FileSystemAccessRule(new SecurityIdentifier(w, null), FileSystemRights.FullControl, inh, PropagationFlags.None, AccessControlType.Allow));
    d.AddAccessRule(new FileSystemAccessRule(new SecurityIdentifier(WellKnownSidType.BuiltinUsersSid, null), FileSystemRights.ReadAndExecute, inh, PropagationFlags.None, AccessControlType.Allow));
    for (int i = 0; Directory.Exists(Dir); i++) try { if ((new DirectoryInfo(Dir).Attributes & FileAttributes.ReparsePoint) != 0) Directory.Delete(Dir); else Directory.Delete(Dir, true); } catch (Exception) { if (i > 15) throw; Thread.Sleep(300); }
    Directory.CreateDirectory(Dir, d); Directory.SetAccessControl(Dir, d);
  }
  static int Install(string sid, string till, string hash) {
    if (!admin) return 5; new SecurityIdentifier(sid); long t = long.Parse(till); if (t > Now() + 31 * 86400 || hash.Length != 64) return 2; foreach (char c in hash) if (!Uri.IsHexDigit(c)) return 2;
    Run(Path.Combine(Environment.SystemDirectory, "schtasks.exe"), "/End /TN " + TASK); Thread.Sleep(300); Lock(); string exe = Path.Combine(Dir, "TalkControl.exe"), self = Process.GetCurrentProcess().MainModule.FileName;
    for (int i = 0; ; i++) try { File.Copy(self, exe, true); break; } catch (IOException) { if (i > 15) throw; Thread.Sleep(300); }
    File.WriteAllLines(Path.Combine(Dir, "grant.txt"), new string[] { sid, till, hash });
    string xml = "<?xml version=\"1.0\" encoding=\"UTF-16\"?><Task version=\"1.2\" xmlns=\"http://schemas.microsoft.com/windows/2004/02/mit/task\"><RegistrationInfo><Description>Talk Wi-Fi: remote help allowed by the owner of this PC. Removes itself when the time is over.</Description></RegistrationInfo>"
      + "<Principals><Principal id=\"A\"><UserId>" + sid + "</UserId><LogonType>InteractiveToken</LogonType><RunLevel>HighestAvailable</RunLevel></Principal></Principals>"
      + "<Settings><MultipleInstancesPolicy>IgnoreNew</MultipleInstancesPolicy><DisallowStartIfOnBatteries>false</DisallowStartIfOnBatteries><StopIfGoingOnBatteries>false</StopIfGoingOnBatteries><AllowStartOnDemand>true</AllowStartOnDemand><ExecutionTimeLimit>PT0S</ExecutionTimeLimit><Priority>4</Priority></Settings>"
      + "<Actions Context=\"A\"><Exec><Command>" + System.Security.SecurityElement.Escape(exe) + "</Command><Arguments>--serve</Arguments></Exec></Actions></Task>";
    string tmp = Path.Combine(Dir, "task.xml"); File.WriteAllText(tmp, xml, Encoding.Unicode); int r = Run(Path.Combine(Environment.SystemDirectory, "schtasks.exe"), "/Create /F /TN " + TASK + " /XML \"" + tmp + "\""); File.Delete(tmp); if (r != 0) throw new Exception("schtasks " + r + ": " + said); return 0;
  }
  static void Remove() {
    if (!admin) return; Run(Path.Combine(Environment.SystemDirectory, "schtasks.exe"), "/Delete /F /TN " + TASK); try { File.Delete(Path.Combine(Dir, "grant.txt")); } catch { }
    // Свой файл удалить на ходу нельзя: это сделает командная строка через пару секунд.
    try { Process.Start(new ProcessStartInfo(Path.Combine(Environment.SystemDirectory, "cmd.exe"), "/c ping -n 4 127.0.0.1 >nul & rd /s /q \"" + Dir + "\"") { UseShellExecute = false, CreateNoWindow = true, WorkingDirectory = Environment.SystemDirectory }); } catch { }
  }
  static string Sha(string s) { using (SHA256 h = SHA256.Create()) { StringBuilder b = new StringBuilder(); foreach (byte x in h.ComputeHash(Encoding.UTF8.GetBytes(s))) b.Append(x.ToString("x2")); return b.ToString(); } }
  static bool Same(string a, string b) { int d = a.Length ^ b.Length; for (int i = 0; i < a.Length && i < b.Length; i++) d |= a[i] ^ b[i]; return d == 0; }
  static int Serve() {
    string[] g; try { g = File.ReadAllLines(Path.Combine(Dir, "grant.txt")); } catch { return 3; } double till = double.Parse(g[1]); if (Now() >= till) { Remove(); return 0; }
    Thread end = new Thread(delegate() { while (Now() < till) Thread.Sleep(5000); Free(); Remove(); Environment.Exit(0); }); end.IsBackground = true; end.Start();
    PipeSecurity ps = new PipeSecurity(); ps.AddAccessRule(new PipeAccessRule(new SecurityIdentifier(g[0]), PipeAccessRights.ReadWrite | PipeAccessRights.CreateNewInstance, AccessControlType.Allow));
    ps.AddAccessRule(new PipeAccessRule(new SecurityIdentifier(WellKnownSidType.NetworkSid, null), PipeAccessRights.FullControl, AccessControlType.Deny));
    int bad = 0; DateTime idle = DateTime.UtcNow;
    while (bad < 10) using (NamedPipeServerStream p = new NamedPipeServerStream(TASK, PipeDirection.InOut, 1, PipeTransmissionMode.Byte, PipeOptions.Asynchronous, 4096, 4096, ps)) {
      IAsyncResult w = p.BeginWaitForConnection(null, null); if (!w.AsyncWaitHandle.WaitOne(120000)) return 0;                  // две минуты никому не нужен — выходим; понадобится — задание запустит снова
      p.EndWaitForConnection(w); StreamReader r = new StreamReader(p, new UTF8Encoding(false)); StreamWriter o = new StreamWriter(p, new UTF8Encoding(false)); string s = r.ReadLine();
      if (s == null || !s.StartsWith("auth ") || !Same(Sha(s.Substring(5)), g[2])) { bad++; Thread.Sleep(1000); continue; }
      Say(o, "hi 1"); if (Read(r, o)) { Remove(); return 0; } Free();
    }
    return 4;
  }

  // ---- команды ----
  /** true — доступ отозван навсегда. */
  static bool Read(TextReader r, TextWriter w) {
    string s; while (true) { try { s = r.ReadLine(); } catch (IOException) { return false; } if (s == null) return false; if (s == "bye") return true;
      try { Do(s.Split('\t'), w); } catch (Exception e) { Say(w, "err " + e.Message.Replace('\r', ' ').Replace('\n', ' ')); } }
  }
  static void Mouse(uint f, int x, int y, int d) { INPUT[] i = new INPUT[1]; i[0].type = 0; i[0].u.mi.dx = x; i[0].u.mi.dy = y; i[0].u.mi.data = d; i[0].u.mi.flags = f; SendInput(1, i, Marshal.SizeOf(typeof(INPUT))); }
  static void Move(double fx, double fy) {
    int vx = GetSystemMetrics(76), vy = GetSystemMetrics(77), vw = GetSystemMetrics(78), vh = GetSystemMetrics(79); if (sw <= 0) { sx = vx; sy = vy; sw = vw; sh = vh; }
    double px = sx + Math.Max(0, Math.Min(1, fx)) * (sw - 1), py = sy + Math.Max(0, Math.Min(1, fy)) * (sh - 1);
    Mouse(0xC001, (int)Math.Round((px - vx) * 65535 / Math.Max(1, vw - 1)), (int)Math.Round((py - vy) * 65535 / Math.Max(1, vh - 1)), 0);
  }
  static void Btn(int b, bool down) { if (b < 0 || b > 2) return; if (down) btns.Add(b); else if (!btns.Remove(b)) return; uint[] f = down ? new uint[] { 2, 0x20, 8 } : new uint[] { 4, 0x40, 0x10 }; Mouse(f[b], 0, 0, 0); }
  static bool Ext(int vk) { return (vk >= 0x21 && vk <= 0x28) || vk == 0x2D || vk == 0x2E || vk == 0x5B || vk == 0x5C || vk == 0x5D || vk == 0xA3 || vk == 0xA5 || vk == 0x6F || vk == 0x90 || vk == 0x2C; }
  static void Key(int vk, bool down) {
    if (vk < 8 || vk > 254) return; if (down) keys.Add(vk); else keys.Remove(vk);
    INPUT[] i = new INPUT[1]; i[0].type = 1; i[0].u.ki.vk = (ushort)vk; i[0].u.ki.scan = (ushort)MapVirtualKey((uint)vk, 0); i[0].u.ki.flags = (down ? 0u : 2u) | (Ext(vk) ? 1u : 0u); SendInput(1, i, Marshal.SizeOf(typeof(INPUT)));
  }
  static void Text(string s) {
    foreach (char c in s) { if (c == '\n') { Key(13, true); Key(13, false); continue; } if (c == '\r') continue; INPUT[] i = new INPUT[2]; for (int k = 0; k < 2; k++) { i[k].type = 1; i[k].u.ki.scan = c; i[k].u.ki.flags = 4u | (k == 1 ? 2u : 0u); } SendInput(2, i, Marshal.SizeOf(typeof(INPUT))); if (s.Length > 50) Thread.Sleep(2); }
  }
  /** Собеседник отключился с зажатой клавишей или кнопкой: отпускаем всё. */
  static void Free() { try { foreach (int k in new List<int>(keys)) Key(k, false); foreach (int b in new List<int>(btns)) Btn(b, false); } catch { } }
  static double D(string s) { return double.Parse(s, System.Globalization.CultureInfo.InvariantCulture); }
  static void Do(string[] a, TextWriter w) {
    switch (a[0]) {
      case "s": sx = (int)D(a[1]); sy = (int)D(a[2]); sw = (int)D(a[3]); sh = (int)D(a[4]); break;
      case "m": Move(D(a[1]), D(a[2])); break;
      case "d": Btn((int)D(a[1]), true); break;
      case "u": Btn((int)D(a[1]), false); break;
      case "w": Mouse(0x800, 0, 0, (int)Math.Max(-1200, Math.Min(1200, D(a[1])))); break;
      case "k": Key((int)D(a[1]), a[2] == "1"); break;
      case "t": Text(Encoding.UTF8.GetString(Convert.FromBase64String(a[1]))); break;
      case "f": Free(); break;
      case "p": { Point c; GetCursorPos(out c); Say(w, "at " + c.X + " " + c.Y); break; }
      case "a": Act(a[1], w); break;
    }
  }
  static void Open(string f, string args) { Process.Start(new ProcessStartInfo(f, args) { UseShellExecute = true }); }
  static void Ui(ThreadStart f) { Thread t = new Thread(f); t.SetApartmentState(ApartmentState.STA); t.IsBackground = true; t.Start(); }
  static void Act(string n, TextWriter w) {
    string sys = Environment.SystemDirectory;
    switch (n) {
      case "taskmgr": Open(Path.Combine(sys, "taskmgr.exe"), ""); break;
      case "cmd": Open(Path.Combine(sys, "cmd.exe"), "/k cd /d %USERPROFILE%"); break;
      case "explorer": Open(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Windows), "explorer.exe"), ""); break;
      case "settings": Open("ms-settings:", ""); break;
      case "devmgr": Open(Path.Combine(sys, "mmc.exe"), "devmgmt.msc"); break;
      case "apps": if (admin) Ui(delegate { Application.Run(new Apps()); }); else Open(Path.Combine(sys, "control.exe"), "appwiz.cpl"); break;
      case "pick": Ui(delegate { using (Form top = Top()) using (OpenFileDialog d = new OpenFileDialog()) { d.Title = "Talk Wi-Fi"; d.Filter = "*.exe; *.msi; *.bat; *.cmd|*.exe;*.msi;*.bat;*.cmd|*.*|*.*"; d.InitialDirectory = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.UserProfile), "Downloads"); if (d.ShowDialog(top) == DialogResult.OK) try { if (d.FileName.EndsWith(".msi", StringComparison.OrdinalIgnoreCase)) Open(Path.Combine(sys, "msiexec.exe"), "/i \"" + d.FileName + "\""); else Open(d.FileName, ""); } catch (Exception e) { Say(w, "err " + e.Message); } } }); break;
      case "reset": Open(Path.Combine(sys, "systemreset.exe"), "--factoryreset"); break;
      case "reboot": Process.Start(new ProcessStartInfo(Path.Combine(sys, "shutdown.exe"), "/r /t 5") { UseShellExecute = false, CreateNoWindow = true }); break;
    }
  }
  static Form Top() { Form f = new Form(); f.TopMost = true; f.ShowInTaskbar = false; f.FormBorderStyle = FormBorderStyle.None; f.Size = new Size(1, 1); f.StartPosition = FormStartPosition.CenterScreen; f.Show(); f.Activate(); return f; }

  /** Список программ: удаление запускается сразу с правами администратора, без окна подтверждения, которое собеседнику не видно. */
  class Apps : Form {
    readonly ListView list = new ListView(); readonly bool ru = System.Globalization.CultureInfo.CurrentUICulture.TwoLetterISOLanguageName == "ru"; readonly HashSet<string> seen = new HashSet<string>();
    public Apps() {
      Text = ru ? "Программы на этом компьютере" : "Programs on this PC"; Size = new Size(720, 520); StartPosition = FormStartPosition.CenterScreen; TopMost = true; Font = new Font("Segoe UI", 10);
      list.Dock = DockStyle.Fill; list.View = View.Details; list.FullRowSelect = true; list.MultiSelect = false; list.Sorting = SortOrder.Ascending; list.Columns.Add(ru ? "Программа" : "Program", 420); list.Columns.Add(ru ? "Версия" : "Version", 110); list.Columns.Add(ru ? "Издатель" : "Publisher", 150);
      Button b = new Button(); b.Text = ru ? "Удалить выбранную программу" : "Uninstall selected program"; b.Dock = DockStyle.Bottom; b.Height = 44; b.Click += delegate { Kill(); }; Controls.Add(list); Controls.Add(b); Activated += delegate { Fill(); }; Fill();
    }
    void Fill() {
      list.BeginUpdate(); list.Items.Clear(); seen.Clear(); const string K = "SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall";
      foreach (RegistryHive hive in new RegistryHive[] { RegistryHive.LocalMachine, RegistryHive.CurrentUser }) foreach (RegistryView v in new RegistryView[] { RegistryView.Registry64, RegistryView.Registry32 })
        try { using (RegistryKey h = RegistryKey.OpenBaseKey(hive, v)) using (RegistryKey k = h.OpenSubKey(K)) { if (k == null) continue; foreach (string n in k.GetSubKeyNames()) try { using (RegistryKey p = k.OpenSubKey(n)) {
          string name = p.GetValue("DisplayName") as string, un = p.GetValue("UninstallString") as string; if (string.IsNullOrEmpty(name) || string.IsNullOrEmpty(un) || Convert.ToInt32(p.GetValue("SystemComponent", 0)) == 1 || !seen.Add(name + un)) continue;
          ListViewItem i = new ListViewItem(new string[] { name, Convert.ToString(p.GetValue("DisplayVersion")), Convert.ToString(p.GetValue("Publisher")) }); i.Tag = un; list.Items.Add(i); } } catch { } } } catch { }
      list.EndUpdate();
    }
    void Kill() {
      if (list.SelectedItems.Count == 0) return; ListViewItem i = list.SelectedItems[0]; if (MessageBox.Show(this, (ru ? "Удалить: " : "Uninstall: ") + i.Text + "?", Text, MessageBoxButtons.OKCancel, MessageBoxIcon.Warning) != DialogResult.OK) return;
      string s = Environment.ExpandEnvironmentVariables((string)i.Tag).Trim(), f, a = ""; if (s.StartsWith("\"")) { int q = s.IndexOf('"', 1); f = s.Substring(1, q - 1); a = s.Substring(q + 1).Trim(); } else { int e = s.IndexOf(".exe", StringComparison.OrdinalIgnoreCase); if (e < 0) { f = s; } else { f = s.Substring(0, e + 4); a = s.Substring(e + 4).Trim(); } }
      if (f.EndsWith("msiexec.exe", StringComparison.OrdinalIgnoreCase)) { f = Path.Combine(Environment.SystemDirectory, "msiexec.exe"); a = a.Replace("/I{", "/X{").Replace("/i{", "/X{"); }
      try { Open(f, a); } catch (Exception e) { MessageBox.Show(this, e.Message, Text); }
    }
  }
}
