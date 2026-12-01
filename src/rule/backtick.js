"use strict";

import Rule from "../rule";
import BacktickDefinition from "../definition/backtick";

import { BACKTICK_RULE_NAME } from "../ruleNames";

export default class BacktickRule extends Rule {
  static fromNothing() {
    const backtickDefinition = BacktickDefinition.fromNothing(),
          name = BACKTICK_RULE_NAME, ///
          opacity = null,
          definitions = [
            backtickDefinition,
          ],
          backtickRule = new BacktickRule(name, opacity, definitions);

    return backtickRule;
  }
}
