"use strict";

import { types } from "occam-lexers";

import Definition from "../definition";
import SignificantTokenTypePart from "../part/terminal/significantTokenType";

const { escapedBacktickType } = types;

export default class BacktickDefinition extends Definition {
  static fromNothing() {
    const significantTokenType = escapedBacktickType, ///
          escapedBacktickSignificantTokenTypePart = SignificantTokenTypePart.fromSignificantTokenType(significantTokenType),
          parts = [
            escapedBacktickSignificantTokenTypePart
          ],
          precedence = null,
          backtickDefinition = new BacktickDefinition(parts, precedence);

    return backtickDefinition;
  }
}
