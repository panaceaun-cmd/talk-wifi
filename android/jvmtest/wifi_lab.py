#!/usr/bin/env python3
"""Виртуальный Wi-Fi для проверки связи: два «телефона» и ноутбук в разных сетевых пространствах Linux (нужны root и pip install pyroute2).
Режимы: normal — обычный роутер; deaf — телефоны не слышат широковещательные пакеты; isolated — роутер не пускает телефон к телефону."""
import subprocess, sys
from pyroute2 import IPRoute, NetNS, netns
HOSTS = {'twA': '10.77.0.11', 'twB': '10.77.0.12', 'twP': '10.77.0.20'}
def down():
    with IPRoute() as ip:
        for n in ['tvtwA', 'tvtwB', 'tvtwP', 'twbr']:
            for i in ip.link_lookup(ifname=n): ip.link('del', index=i)
    for n in HOSTS:
        try: netns.remove(n)
        except Exception: pass
def up(mode):
    down()
    with IPRoute() as ip:
        ip.link('add', ifname='twbr', kind='bridge'); b = ip.link_lookup(ifname='twbr')[0]; ip.link('set', index=b, state='up')
        if mode == 'cell': ip.addr('add', index=b, address='10.77.0.1', prefixlen=24)      # «интернет»: узел стоит на роутере
        for n, a in HOSTS.items():
            netns.create(n); ip.link('add', ifname='tv' + n, kind='veth', peer={'ifname': 'wlan0', 'net_ns_fd': n})
            i = ip.link_lookup(ifname='tv' + n)[0]; ip.link('set', index=i, master=b, state='up')
            if mode in ('isolated', 'cell') and n != 'twP': ip.brport('set', index=i, isolated=1)
            with NetNS(n) as ns:
                lo = ns.link_lookup(ifname='lo')[0]; ns.link('set', index=lo, state='up'); w = ns.link_lookup(ifname='wlan0')[0]
                ns.addr('add', index=w, address=a, prefixlen=24, broadcast='10.77.0.255'); ns.link('set', index=w, state='up'); ns.route('add', dst='0.0.0.0/0', gateway='10.77.0.1')
            if mode == 'deaf' and n != 'twP':
                r = 'table inet t {\n chain i {\n type filter hook input priority 0;\n meta pkttype broadcast udp dport 47600 drop\n }\n}\n'
                subprocess.run(['nsenter', '--net=/var/run/netns/' + n, 'nft', '-f', '-'], input=r.encode(), check=True)
down() if sys.argv[1] == 'down' else up(sys.argv[1])
