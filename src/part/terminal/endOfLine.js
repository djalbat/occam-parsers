"use strict";

import { specialSymbols } from "occam-lexers";

import Frame from "../../frame";
import TerminalPart from "../../part/terminal";
import EndOfLineNode from "../../node/terminal/endOfLine";

import { thunk } from "../../utilities/stack";

const { endOfLine } = specialSymbols;

export default class EndOfLinePart extends TerminalPart {
  isConsuming(ruleMap, visitedRules = [], checkForCutParts = false) {
    const consuming = true;

    return consuming;
  }

  parse(frame, state, forward, back) {
    const stateEmpty = state.isEmpty();

    if (stateEmpty) {
      return thunk(back);
    }

    const nextSignificantToken = state.getNextSignificantToken(),
          significantToken = nextSignificantToken, ///
          significantTokenEndOfLineToken = significantToken.isEndOfLineToken();

    if (!significantTokenEndOfLineToken) {
      return thunk(back);
    }

    const endOfLineNode = EndOfLineNode.fromSignificantToken(significantToken),
          childNode = endOfLineNode,
          partFrame = Frame.fromChildNode(childNode);

    state = state.advance();

    frame = this.compose(frame, partFrame);

    return thunk(forward, frame, state, back);
  }

  asString() {
    const string = `${endOfLine}`;

    return string;
  }

  static fromNothing() {
    const endOfLinePart = new EndOfLinePart();

    return endOfLinePart;
  }
}
