"use strict";

import { specialSymbols } from "occam-lexers";

import Frame from "../../frame";
import TerminalPart from "../../part/terminal";
import TerminalNode from "../../node/terminal";

const { backtick, escapedBacktick } = specialSymbols;

export default class BacktickPart extends TerminalPart {
  isConsuming(ruleMap, visitedRules = [], checkForCutParts = false) {
    const consuming = true;

    return consuming;
  }

  parse(frame, state, forward, back) {
    const stateEmpty = state.isEmpty();

    if (stateEmpty) {
      return back();
    }

    const nextSignificantToken = state.getNextSignificantToken(),
          significantToken = nextSignificantToken, ///
          content = significantToken.getContent();

    if (content !== backtick) {
      return back();
    }

    const terminalNode = TerminalNode.fromSignificantToken(significantToken),
          childNode = terminalNode,
          partFrame = Frame.fromChildNode(childNode);

    state = state.advance();

    frame = this.compose(frame, partFrame);

    return forward(frame, state, back);
  }

  asString() {
    const string = `"${escapedBacktick}"`;
    
    return string;
  }

  static fromNothing() {
    const backtickPart = new BacktickPart();

    return backtickPart;
  }
}
