'use strict';
// Вместо TalkControl.exe на Linux: записывает полученные команды в файл.
const fs = require('fs'); process.stdout.write('hi 0\n'); require('readline').createInterface({ input: process.stdin }).on('line', (l) => fs.appendFileSync(process.env.TALKWIFI_CTLLOG, l + '\n')).on('close', () => process.exit(0));
