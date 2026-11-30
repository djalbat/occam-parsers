"use strict";

import { specialSymbols } from "occam-lexers";
import { stringUtilities } from "necessary";

import VerticalBranchParseTree from "./verticalBranch";

const { strlen } = stringUtilities,
      { endOfLine } = specialSymbols;

export default class EndOfLineNodeParseTree extends VerticalBranchParseTree {
  static fromNothing() {
    const string = endOfLine, ///
          stringLength = strlen(string),
          verticalBranchParseTreeWidth = stringLength, ///
          verticalBranchParseTree = VerticalBranchParseTree.fromWidth(verticalBranchParseTreeWidth),
          verticalBranchPosition = verticalBranchParseTree.getVerticalBranchPosition(),
          terminalNodeParseTree = VerticalBranchParseTree.fromStringAndVerticalBranchPosition(EndOfLineNodeParseTree, string, verticalBranchPosition);

    terminalNodeParseTree.appendToTop(verticalBranchParseTree);

    const endOfLineNodeParseTree = terminalNodeParseTree; ///

    return endOfLineNodeParseTree;
  }
}
