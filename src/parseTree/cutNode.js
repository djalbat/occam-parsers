"use strict";

import { specialSymbols } from "occam-lexers";
import { stringUtilities } from "necessary";

import VerticalBranchParseTree from "../parseTree/verticalBranch";

const { strlen } = stringUtilities,
      { backtick } = specialSymbols;

class CutNodeParseTree extends VerticalBranchParseTree {
  static fromNothing() {
    const string = `${backtick}`,
          stringLength = strlen(string),
          verticalBranchParseTreeWidth = stringLength, ///
          verticalBranchParseTree = VerticalBranchParseTree.fromWidth(verticalBranchParseTreeWidth),
          verticalBranchPosition = verticalBranchParseTree.getVerticalBranchPosition(),
          terminalNodeParseTree = VerticalBranchParseTree.fromStringAndVerticalBranchPosition(CutNodeParseTree, string, verticalBranchPosition);

    terminalNodeParseTree.appendToTop(verticalBranchParseTree);

    const cutNodeParseTree = terminalNodeParseTree; ///

    return cutNodeParseTree;
  }
}

module.exports = CutNodeParseTree;
