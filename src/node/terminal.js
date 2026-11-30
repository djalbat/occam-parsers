"use strict";

import TerminalNodeParseTree from "../parseTree/terminalNode";

export default class TerminalNode {
  constructor(significantToken, parentNode) {
    this.significantToken = significantToken;
    this.parentNode = parentNode;
  }

  getSignificantToken() {
    return this.significantToken;
  }

  getParentNode() {
    return this.parentNode;
  }

  setSignificantToken(significantToken) {
    this.significantToken = significantToken;
  }

  setParentNode(parentNode) {
    this.parentNode = parentNode;
  }

  isNoWhitespaceNode() {
    const noWhitespaceNode = false;

    return noWhitespaceNode;
  }

  isCutNode() {
    const cutNode = false;

    return cutNode;
  }

  isEpsilonNode() {
    const epsilonNode = false;

    return epsilonNode;
  }

  isTerminalNode() {
    const terminalNode = true;
    
    return terminalNode;
  }

  isNonTerminalNode() {
    const nonTerminalNode = false;

    return nonTerminalNode;
  }

  getIndex() {
    const childNode = this, ///
          index = this.parentNode.indexOf(childNode);

    return index;
  }

  isSingle() {
    let single = false;

    if (this.parentNode !== null) {
      const singleChildNode = this.parentNode.getSingleChildNode();

      single = (singleChildNode !== null);
    }

    return single;
  }

  isSingular() {
    const singular = false;

    return singular;
  }

  isNonSingle() {
    let nonSingle = false;

    if (this.parentNode !== null) {
      const singleChildNode = this.parentNode.getSingleChildNode();

      nonSingle = (singleChildNode === null);
    }

    return nonSingle;
  }

  isNonSingular() {
    const nonSingular = false;

    return nonSingular;
  }

  isIntervening() {
    const intervening = false;

    return intervening;
  }

  isRewritable() {
    const rewritable = false;

    return rewritable;
  }

  isUnprecedented() {
    let unprecedented = false;

    return unprecedented;
  }

  getType() { return this.significantToken.getType(); }

  getContent() { return this.significantToken.getContent(); }

  comparePrecedence(precedence, first, last) {
    const precedenceCompares = true;

    return precedenceCompares;
  }

  getFirstSignificantTokenIndex(tokens) {
    const significantTokenIndex = this.getSignificantTokenIndex(tokens),
          firstSignificantTokenIndex = significantTokenIndex; ///

    return firstSignificantTokenIndex;
  }

  getLastSignificantTokenIndex(tokens) {
    const significantTokenIndex = this.getSignificantTokenIndex(tokens),
          lastSignificantTokenIndex = significantTokenIndex; ///

    return lastSignificantTokenIndex;
  }

  getSignificantTokenIndex(tokens) {
    let significantTokenIndex = null;

    if (this.significantToken !== null) {
      significantTokenIndex = tokens.indexOf(this.significantToken);
    }

    return significantTokenIndex;
  }

  getSignificantTokens(significantTokens = []) {
    if (this.significantToken !== null) {
      significantTokens.push(this.significantToken);
    }

    return significantTokens;
  }

  getAncestorNodes() {
    const ancestorNodes = [];

    let ancestorNode = this.parentNode; ///

    while (ancestorNode !== null) {
      ancestorNodes.push(ancestorNode);

      const parentNode = ancestorNode.getParentNode();

      ancestorNode = parentNode;  ///
    }

    return ancestorNodes;
  }

  mapAncestorNode(callback) {
    const ancestorNodes = this.getAncestorNodes();

    return ancestorNodes.map(callback);
  }

  someAncestorNode(callback) {
    let result = false;

    let index = 0,
        ancestorNode = this.parentNode; ///

    while (ancestorNode !== null) {
      result = !!callback(ancestorNode, index); ///

      if (result) {
        break;
      }

      const parentNode = ancestorNode.getParentNode();

      ancestorNode = parentNode;  ///

      index++;
    }

    return result;
  }

  findAncestorNode(callback) {
    let index = 0,
        ancestorNode = this.parentNode; ///

    while (ancestorNode !== null) {
      const result = callback(ancestorNode, index);

      if (result) {
        return ancestorNode;
      }

      const parentNode = ancestorNode.getParentNode();

      ancestorNode = parentNode;  ///

      index++;
    }

    ancestorNode = undefined;

    return ancestorNode;
  }

  everyAncestorNode(callback) {
    let result = true;

    let index = 0,
        ancestorNode = this.parentNode; ///

    while (ancestorNode !== null) {
      result = !!callback(ancestorNode, index); ///

      if (!result) {
        break;
      }

      const parentNode = ancestorNode.getParentNode();

      ancestorNode = parentNode;  ///

      index++;
    }

    return result;
  }

  filterAncestorNode(callback) {
    const ancestorNodes = this.getAncestorNodes();

    return ancestorNodes.filter(callback);
  }

  reduceAncestorNode(callback, initialValue) {
    const ancestorNodes = this.getAncestorNodes();

    return ancestorNodes.reduce(callback, initialValue);
  }

  forEachAncestorNode(callback) {
    const ancestorNodes = this.getAncestorNodes();

    ancestorNodes.forEach(callback);
  }

  getDescendantNodes(descendantNodes = []) {
    return descendantNodes;
  }

  getFlattenedChildNodes(flattenedChildNodes = []) {
    const flattedChildNode = this;

    flattenedChildNodes.push(flattedChildNode);

    return flattenedChildNodes;
  }

  someDescendantNode(callback) {
    const result = false;

    return result;
  }

  findDescendantNode(callback) {
    let descendantNode = undefined;

    return descendantNode;
  }

  everyDescendantNode(callback) {
    let result = true;

    return result;
  }

  asParseTree(tokens) {
    const terminalNode = this,  ///
          terminalNodeParseTree = TerminalNodeParseTree.fromTerminalNodeAndTokens(terminalNode, tokens),
          parseTree = terminalNodeParseTree;  ///

    return parseTree;
  }

  match(node, depth = Infinity, exactly = false) {
    let matches = false;

    const nodeTerminalNode = node.isTerminalNode();

    if (nodeTerminalNode) {
      const terminalNode = node,  ///
            significantToken = terminalNode.getSignificantToken();

      matches = exactly ?
                  (this.significantToken === significantToken) :
                     this.significantToken.match(significantToken);
    }

    return matches;
  }

  isolate() {
    ///
  }

  rewrite(state) {
    const terminalNode = this;  ///

    return terminalNode;
  }

  restore(alternate, state) {
    const terminate = false;

    ///

    return terminate;
  }

  clone(...remainingArguments) {
    const Class = this.constructor,
          parentNode = null,
          significantToken = this.significantToken,
          terminalNode = new Class(significantToken, parentNode, ...remainingArguments);

    return terminalNode;
  }

  remove() {
    const removedChildNode = this;  ///

    this.parentNode.removeChildNode(removedChildNode);
  }

  destroy() {
    this.parentNode = null;
    this.significantToken = null;
  }

  static fromNothing(Class, ...remainingArguments) {
    if (Class === undefined) {
      Class = TerminalNode; ///
    }

    const significantToken = null,
          parentNode = null,
          terminalNode = new Class(significantToken, parentNode, ...remainingArguments);

    return terminalNode;
  }

  static fromSignificantToken(Class, significantToken, ...remainingArguments) {
    if (significantToken === undefined) {
      significantToken = Class; ///

      Class = TerminalNode; ///
    }

    const parentNode = null,
          terminalNode = new Class(significantToken, parentNode, ...remainingArguments);

    return terminalNode;
  }
}
