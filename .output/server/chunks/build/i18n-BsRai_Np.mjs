import { d as defineEventHandler, g as getHeader, p as parseCookies } from '../routes/api/index.mjs';
import 'node:http';
import 'node:https';
import 'node:fs';
import 'node:path';
import 'node:url';
import '@iconify/utils';
import 'consola/core';
import 'node:module';

const i18n = defineEventHandler((event) => {
  getHeader(event, "cookie");
  const cookies = parseCookies(event);
  const locale = cookies["i18n_redirected"] || "zh";
  event.context.locale = locale;
});

export { i18n as default };
//# sourceMappingURL=i18n-BsRai_Np.mjs.map
