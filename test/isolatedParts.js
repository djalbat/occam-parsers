"use strict";

const { testUtilities } = require("../lib"); ///

const { compareParseTreeStrings, parseTreeStringFromEntriesBNFAndContent, parseTreeStringFromEntriesBNFPrecedenceMapAndContent } = testUtilities;

describe("Isolated parts", () => {
  const entries = [
    {
      "unassigned": "^[^\\s]"
    }
  ];

  describe("an isolated terminal part", () => {
    const bnf = `
    
      S ::= "(" (.) ")" ;
    
    `;

    describe("content with three token", () => {
      const content = "(a)";

      it("results in the requisite parse tree" , () => {
        const parseTreeString = parseTreeStringFromEntriesBNFAndContent(entries, bnf, content);

        assert.isTrue(compareParseTreeStrings(parseTreeString, `
                    
                                     S [0]                           
                                       |                             
                   -----------------------------------------         
                   |                   |                   |         
          "("[unassigned] [0] "a"[unassigned] [0] ")"[unassigned] [0]
    
        `));
      });
    });
  });

  describe("an isolated non-terminal part", () => {
    describe("with no precedence", () => {
      const bnf = `
    
        S ::= "(" (T) ")" ;
      
        T ::= . ;
      
      `;

      describe("content with three token", () => {
        const content = "(a)";

        it("results in the requisite parse tree" , () => {
          const parseTreeString = parseTreeStringFromEntriesBNFAndContent(entries, bnf, content);

          assert.isTrue(compareParseTreeStrings(parseTreeString, `
                                
                                       S [0]                           
                                         |                             
                     -----------------------------------------         
                     |                   |                   |         
            "("[unassigned] [0]        T [0]        ")"[unassigned] [0]
                                         |                             
                                "a"[unassigned] [0]                    
    
         `));
        });
      });
    });

    describe("with an inteverning precedence", () => {
      const bnf = `
    
        S ::= "(" (T) ")" ;
      
        T ::= . - ;
      
      `;

      describe("content with three token", () => {
        const content = "(a)";

        it("results in the requisite parse tree" , () => {
          const parseTreeString = parseTreeStringFromEntriesBNFAndContent(entries, bnf, content);

          assert.isTrue(compareParseTreeStrings(parseTreeString, `
                                            
                                       S [0]                           
                                         |                             
                     -----------------------------------------         
                     |                   |                   |         
            "("[unassigned] [0]     T [0] (( ))     ")"[unassigned] [0]
                                         |                             
                                "a"[unassigned] [0]                    
    
         `));
        });
      });
    });

    describe("with a non-inteverning precedence", () => {
      const bnf = `
    
              S ::= "(" (T) ")" ;
            
              T ::= .  - T ;
            
            `,
            precedenceMap = {
              T: 1
            };

      describe("content with three token", () => {
        const content = "(a)";

        it("results in the requisite parse tree" , () => {
          const parseTreeString = parseTreeStringFromEntriesBNFPrecedenceMapAndContent(entries, bnf, precedenceMap, content);

          assert.isTrue(compareParseTreeStrings(parseTreeString, `
                                                        
                                       S [0]                           
                                         |                             
                     -----------------------------------------         
                     |                   |                   |         
            "("[unassigned] [0]     T [0] ((1))     ")"[unassigned] [0]
                                         |                             
                                "a"[unassigned] [0]                    
    
         `));
        });
      });
    });
  });
});
