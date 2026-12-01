"use strict";

import { types } from "occam-lexers";

import Definition from "../definition";
import SignificantTokenTypePart from "../part/terminal/significantTokenType";

const { backtickType } = types;

export default class CutDefinition extends Definition {
  static fromNothing() {
    const significantTokenType = backtickType, ///
          backtickSignificantTokenTypePart = SignificantTokenTypePart.fromSignificantTokenType(significantTokenType),
          parts = [
            backtickSignificantTokenTypePart
          ],
          precedence = null,
          cutDefinition = new CutDefinition(parts, precedence);

    return cutDefinition;
  }
}
