import { s as success_filled_default, w as warning_filled_default, e as circle_close_filled_default, i as info_filled_default, l as loading_default, f as circle_check_default, g as circle_close_default, j as close_default } from './index-BEQKTLr5.mjs';
import { q as definePropType } from './server.mjs';

const iconPropType = definePropType([
  String,
  Object,
  Function
]);
const TypeComponents = {
  Close: close_default,
  SuccessFilled: success_filled_default,
  InfoFilled: info_filled_default,
  WarningFilled: warning_filled_default,
  CircleCloseFilled: circle_close_filled_default
};
const TypeComponentsMap = {
  success: success_filled_default,
  warning: warning_filled_default,
  error: circle_close_filled_default,
  info: info_filled_default
};
const ValidateComponentsMap = {
  validating: loading_default,
  success: circle_check_default,
  error: circle_close_default
};

export { TypeComponentsMap as T, ValidateComponentsMap as V, TypeComponents as a, iconPropType as i };
//# sourceMappingURL=icon-DVYYh2t3.mjs.map
