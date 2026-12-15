"use strict";

function rewrite(state) {
  let nonTerminalNode = this; ///

  const rewritable = this.isRewritable();

  if (rewritable) {
    nonTerminalNode = nonTerminalNode.clone();  ///

    nonTerminalNode = nonTerminalNode.balance();  ///
  }

  return nonTerminalNode;
}

function balance() {
  let nonTerminalNode = this; ///

  this.tiltLeft();

  this.tiltRight();

  const whollyUnprecedented = this.isWhollyUnprecedented();

  if (whollyUnprecedented) {
    nonTerminalNode = null;
  }

  return nonTerminalNode;
}

function tiltLeft() {
  let changed;

  const strict = true;

  do {
    changed = this.tiltLeftPass(strict);
  } while (changed);
}

function tiltRight() {
  let changed;

  const strict = true;

  do {
    changed = this.tiltRightPass(strict);
  } while (changed);
}

function tiltLeftPass(strict = false) {
  let changed = false;

  this.forEachChildNonTerminalNode((childNonTerminalNode) => {
    changed = childNonTerminalNode.tiltLeftPass() || changed;
  });

  const rightLeaning = this.isRightLeaning(strict);

  if (rightLeaning) {
    changed = true;

    this.leanLeft();
  }

  return changed;
}

function tiltRightPass(strict = false) {
  let changed = false;

  this.forEachChildNonTerminalNode((childNonTerminalNode) => {
    changed = childNonTerminalNode.tiltRightPass() || changed;
  });

  const leftLeaning = this.isLeftLeaning(strict),
        unprecedented = this.isUnprecedented();

  if (leftLeaning && unprecedented) {
    changed = true;

    this.leanRight();
  }

  return changed;
}

function isLeftLeaning(strict = false) {
  let leftLeaning = false;

  const rewritable = this.isRewritable();

  if (rewritable) {
    const leftLeaningNode = this.retrieveLeftLeaningNode(strict);

    if (leftLeaningNode !== null) {
      const nonTerminalNode = leftLeaningNode,  ///
            rightLeaningNode = nonTerminalNode.retrieveRightLeaningNode();  ///

      if (rightLeaningNode !== null) {
        leftLeaning = true;
      }
    }
  }

  return leftLeaning;
}

function isRightLeaning(strict = false) {
  let rightLeaning = false;

  const rewritable = this.isRewritable();

  if (rewritable) {
    const rightLeaningNode = this.retrieveRightLeaningNode(strict);

    if (rightLeaningNode !== null) {
      const nonTerminalNode = rightLeaningNode, ///
            leftLeaningNode = nonTerminalNode.retrieveLeftLeaningNode();  ///

      if (leftLeaningNode !== null) {
        rightLeaning = true;
      }
    }
  }

  return rightLeaning;
}

function retrieveLeftLeaningNode(strict = false) {
  let leftLeaningNode = null;

  const branchingDescendantNode = this.getBranchingDescendantNode();

  if (branchingDescendantNode !== null) {
    branchingDescendantNode.forwardsSomeChildNode((childNode) => {
      let descendantNode = childNode, ///
          descendantNonTerminalNode,
          descendantNodeNonTerminalNode;

      descendantNodeNonTerminalNode = descendantNode.isNonTerminalNode();

      if (descendantNodeNonTerminalNode) {
        descendantNonTerminalNode = descendantNode; ///

        const leafDescendantNode = descendantNonTerminalNode.getLeafDescendantNode();

        descendantNode = leafDescendantNode; ///
      }

      descendantNodeNonTerminalNode = descendantNode.isNonTerminalNode();

      if (descendantNodeNonTerminalNode) {
        descendantNonTerminalNode = descendantNode; ///

        leftLeaningNode = descendantNonTerminalNode; ///
      }

      return true;
    });
  }

  if (strict) {
    if (leftLeaningNode !== null) {
      const ruleName = leftLeaningNode.getRuleName();

      if (ruleName !== this.ruleName) {
        leftLeaningNode = null;
      }
    }
  }

  return leftLeaningNode;
}

function retrieveRightLeaningNode(strict = false) {
  let rightLeaningNode = null;

  const branchingDescendantNode = this.getBranchingDescendantNode();

  if (branchingDescendantNode !== null) {
    branchingDescendantNode.backwardsSomeChildNode((childNode) => {
      let descendantNode = childNode, ///
          descendantNonTerminalNode,
          descendantNodeNonTerminalNode;

      descendantNodeNonTerminalNode = descendantNode.isNonTerminalNode();

      if (descendantNodeNonTerminalNode) {
        descendantNonTerminalNode = descendantNode; ///

        const leafDescendantNode = descendantNonTerminalNode.getLeafDescendantNode();

        if (leafDescendantNode === null) {
          descendantNonTerminalNode.getLeafDescendantNode();
        }

        descendantNode = leafDescendantNode; ///
      }

      descendantNodeNonTerminalNode = descendantNode.isNonTerminalNode();

      if (descendantNodeNonTerminalNode) {
        descendantNonTerminalNode = descendantNode; ///

        rightLeaningNode = descendantNonTerminalNode; ///
      }

      return true;
    });
  }

  if (strict) {
    if (rightLeaningNode !== null) {
      const ruleName = rightLeaningNode.getRuleName();

      if (ruleName !== this.ruleName) {
        rightLeaningNode = null;
      }
    }
  }

  return rightLeaningNode;
}

function getLeafDescendantNode() {
  let leafDescendantNode;

  const intervening = this.isIntervening();

  if (intervening) {
    const singleChildNode = this.getSingleChildNode();

    leafDescendantNode = singleChildNode; ///
  } else {
    leafDescendantNode= this; ///
  }

  return leafDescendantNode;
}

function getBranchingDescendantNode() {
  let branchingDescendantNode = null;

  const nonSingular = this.isNonSingular();

  if (nonSingular) {
    branchingDescendantNode= this; ///
  } else {
    const singleChildNode = this.getSingleChildNode(),
      singleChildNodeIntervening = singleChildNode.isIntervening();

    if (singleChildNodeIntervening) {
      branchingDescendantNode = singleChildNode; ///
    }
  }

  return branchingDescendantNode;
}

function getEffectiveDescendantNode() {
  let effectiveDescendantNode = this; ///

  const singular = this.isSingular();

  if (singular) {
    const singleChildNode = this.getSingleChildNode(),
          singleChildNodeNonTerminalNode = singleChildNode.isNonTerminalNode();

    if (singleChildNodeNonTerminalNode) {
      effectiveDescendantNode = singleChildNode; ///
    }
  }

  return effectiveDescendantNode;
}

function getEffectiveAscendantNode() {
  let effectiveAscendantNode = this;

  const single = this.isSingle();

  if (single) {
    const parentNode = this.getParentNode();

    effectiveAscendantNode = parentNode; ///
  }

  return effectiveAscendantNode;
}

function leanLeft() {
  const rightLeaningNode = this.retrieveRightLeaningNode(),
        rightLeftLeaningNode = rightLeaningNode.retrieveLeftLeaningNode(),  ///
        branchingDescendantNode = this.getBranchingDescendantNode(),
        rightLeaningDescendantNode = rightLeaningNode.getEffectiveDescendantNode(), ///
        rightLeaningAscendantNode = rightLeaningDescendantNode.getEffectiveAscendantNode(), ///
        rightLeftLeaningAscendantNode = rightLeftLeaningNode.getEffectiveAscendantNode(); ///

  this.rotateLeft(branchingDescendantNode, rightLeaningNode, rightLeaningDescendantNode, rightLeaningAscendantNode, rightLeftLeaningAscendantNode);
}

function leanRight() {
  const leftLeaningNode = this.retrieveLeftLeaningNode(),
        leftRightLeaningNode = leftLeaningNode.retrieveRightLeaningNode(),  ///
        branchingDescendantNode = this.getBranchingDescendantNode(),
        leftLeaningDescendantNode = leftLeaningNode.getEffectiveDescendantNode(), ///
        leftLeaningAscendantNode = leftLeaningDescendantNode.getEffectiveAscendantNode(), ///
        leftRightLeaningAscendantNode = leftRightLeaningNode.getEffectiveAscendantNode(); ///

  this.rotateRight(branchingDescendantNode, leftLeaningNode, leftLeaningDescendantNode, leftLeaningAscendantNode, leftRightLeaningAscendantNode);
}

function rotateLeft(branchingDescendantNode, rightLeaningNode, rightLeaningDescendantNode, rightLeaningAscendantNode, rightLeftLeaningAscendantNode) {
  let removedChildNodes,
      prependedChildNodes;

  removedChildNodes = rightLeaningDescendantNode.removeAllButFirstChildNode();

  const rightChildNodes = removedChildNodes;  ///

  rightLeftLeaningAscendantNode.remove();

  removedChildNodes = branchingDescendantNode.removeAllButLastChildNode();

  const leftChildNodes = removedChildNodes; ///

  rightLeaningAscendantNode.remove();

  prependedChildNodes = [  ///
    ...leftChildNodes,
    rightLeftLeaningAscendantNode
  ];

  rightLeaningDescendantNode.prependChildNodes(prependedChildNodes);

  prependedChildNodes = [  ///
    rightLeaningAscendantNode,
    ...rightChildNodes
  ];

  branchingDescendantNode.prependChildNodes(prependedChildNodes);

  const opacity = rightLeaningNode.getOpacity(),
        ruleName = rightLeaningNode.getRuleName(),
        precedence = rightLeaningNode.getPrecedence();

  rightLeaningNode.setOpacity(this.opacity);

  rightLeaningNode.setRuleName(this.ruleName);

  rightLeaningNode.setPrecedence(this.precedence);

  this.opacity = opacity;

  this.ruleName = ruleName;

  this.precedence = precedence;
}

function rotateRight(branchingDescendantNode, leftLeaningNode, leftLeaningDescendantNode, leftLeaningAscendantNode, leftRightLeaningAscendantNode) {
  let removedChildNodes,
      prependedChildNodes;

  removedChildNodes = leftLeaningDescendantNode.removeAllButLastChildNode();

  const leftChildNodes = removedChildNodes;  ///

  leftRightLeaningAscendantNode.remove();

  removedChildNodes = branchingDescendantNode.removeAllButFirstChildNode();

  const rightChildNodes = removedChildNodes; ///

  leftLeaningAscendantNode.remove();

  prependedChildNodes = [  ///
    leftRightLeaningAscendantNode,
    ...rightChildNodes,
  ];

  leftLeaningDescendantNode.prependChildNodes(prependedChildNodes);

  prependedChildNodes = [  ///
    ...leftChildNodes,
    leftLeaningAscendantNode
  ];

  branchingDescendantNode.prependChildNodes(prependedChildNodes);

  const opacity = leftLeaningNode.getOpacity(),
        ruleName = leftLeaningNode.getRuleName(),
        precedence = leftLeaningNode.getPrecedence();

  leftLeaningNode.setOpacity(this.opacity);

  leftLeaningNode.setRuleName(this.ruleName);

  leftLeaningNode.setPrecedence(this.precedence);

  this.opacity = opacity;

  this.ruleName = ruleName;

  this.precedence = precedence;
}

function forEachChildNonTerminalNode(callback) {
  this.forEachChildNode((childNode) => {
    const childNodeNonTerminalNode = childNode.isNonTerminalNode();

    if (childNodeNonTerminalNode) {
      const nonTerminalNode = childNode;  //.

      callback(nonTerminalNode);
    }
  });
}

function removeAllButFirstChildNode() {
  const multiplicity = this.getMultiplicity(),
        startIndex = 1,
        deleteCount = (multiplicity - 1),
        removedChildNodes = this.spliceChildNodes(startIndex, deleteCount);

  return removedChildNodes;
}

function removeAllButLastChildNode() {
  const multiplicity = this.getMultiplicity(),
        startIndex = 0,
        deleteCount = (multiplicity - 1),
        removedChildNodes = this.spliceChildNodes(startIndex, deleteCount);

  return removedChildNodes;
}

function isWhollyUnprecedented() {
  let whollyUnprecedented = false;

  const unprecedented = this.isUnprecedented();

  if (unprecedented) {
    whollyUnprecedented = true;
  } else {
    this.forEachChildNonTerminalNode((childNonTerminalNode) => {
      whollyUnprecedented = whollyUnprecedented || childNonTerminalNode.isWhollyUnprecedented();
    });
  }

  return whollyUnprecedented;
}

const precedenceMixins = {
  rewrite,
  balance,
  tiltLeft,
  tiltRight,
  tiltLeftPass,
  tiltRightPass,
  isLeftLeaning,
  isRightLeaning,
  retrieveLeftLeaningNode,
  retrieveRightLeaningNode,
  getLeafDescendantNode,
  getBranchingDescendantNode,
  getEffectiveDescendantNode,
  getEffectiveAscendantNode,
  leanLeft,
  leanRight,
  rotateLeft,
  rotateRight,
  forEachChildNonTerminalNode,
  removeAllButFirstChildNode,
  removeAllButLastChildNode,
  isWhollyUnprecedented
};

export default precedenceMixins;
