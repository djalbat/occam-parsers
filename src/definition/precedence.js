"use strict";

import { types, specialSymbols } from "occam-lexers";

import Definition from "../definition";
import OptionalPartPart from "../part/nonTerminal/optionalPart";
import StringLiteralPart from "../part/terminal/stringLiteral";
import SignificantTokenTypePart from "../part/terminal/significantTokenType";

const { hyphen } = specialSymbols,
      { nameType } = types;

export default class PrecedenceDefinition extends Definition {
  static fromNothing() {
    const content = hyphen, ///
          significantTokenType = nameType,  ///
          hyphenStringLiteralPart = StringLiteralPart.fromContent(content),
          nameSignificantTokenTypePart = SignificantTokenTypePart.fromSignificantTokenType(significantTokenType),
          optionalNameSignificantTokenTypePartPart = OptionalPartPart.fromPart(nameSignificantTokenTypePart),
          parts = [
            hyphenStringLiteralPart,
            optionalNameSignificantTokenTypePartPart
          ],
          precedence = null,
          precedenceDefinition = new PrecedenceDefinition(parts, precedence);

    return precedenceDefinition;
  }
}
