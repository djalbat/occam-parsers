"use strict";

const { testUtilities } = require("../lib"); ///

const { compareParseTreeStrings,
        nodeFromEntriesBNFAndContent,
        parseTreeStringFromEntriesBNFAndContent,
        nodeFromEntriesBNFPrecedenceMapAndContent,
        parseTreeStringFromEntriesBNFPrecedenceMapAndContent } = testUtilities;

describe("Precedence", () => {
  const entries = [
    {
      "unassigned": "^[^\\s]"
    }
  ];

  describe("an isolated part", () => {
    const bnf = `
          
            S ::= ( T ... "." ) ;
            
            T ::= "(" (T) ")" - BRACKETS
            
                | A "u" B     - UNION 
            
                ;
            
            A ::= . ;
            
            B ::= . ;
          
          `,
          precedenceMap = {
            BRACKETS: 3,
            UNION: 2
          };

    describe("correctly nested expressions", () => {
      const content = "(A u B).";

      it("results in the requisite parse tree" , () => {
        const parseTreeString = parseTreeStringFromEntriesBNFPrecedenceMapAndContent(entries, bnf, precedenceMap, content);

        assert.isTrue(compareParseTreeStrings(parseTreeString, `
                            
                                                                                       S [0]                                     
                                                                                         |                                       
                                                           -------------------------------------------------------------         
                                                           |                                                           |         
                                                       T [0] (3)                                              "."[unassigned] [0]
                                                           |                                                                     
                   ---------------------------------------------------------------------------------                             
                   |                                       |                                       |                             
          "("[unassigned] [0]                         T [0] ((2))                         ")"[unassigned] [0]                    
                                                           |                                                                     
                                       -----------------------------------------                                                 
                                       |                   |                   |                                                 
                                     A [0]        "u"[unassigned] [0]        B [0]                                               
                                       |                                       |                                                 
                              "A"[unassigned] [0]                     "B"[unassigned] [0]                                        
    
       `));
      });
    });
  });

  describe("left assiciativity", () => {
    const bnf = `
  
            S ::= ( E... "." ) ;
            
            E ::= T "+" T     - PLUS ;
            
            T ::= . "+" .     - PLUS 
            
            | .  
            
            ;
          
          `,
          precedenceMap = {
            PLUS: -100
          };

    describe("correctly nested terms", () => {
      const content = "x + y + z.";

      it("results in the requisite parse tree" , () => {
        const parseTreeString = parseTreeStringFromEntriesBNFPrecedenceMapAndContent(entries, bnf, precedenceMap, content);

        assert.isTrue(compareParseTreeStrings(parseTreeString, `
                            
                                                                                            S [0]                                
                                                                                              |                                  
                                                                     ---------------------------------------------------         
                                                                     |                                                 |         
                                                               E [0] (-100)                                   "."[unassigned] [0]
                                                                     |                                                           
                                       -------------------------------------------------------------                             
                                       |                                       |                   |                             
                                 T [0] (-100)                         "+"[unassigned] [0]        T [0]                           
                                       |                                                           |                             
                   -----------------------------------------                              "z"[unassigned] [0]                    
                   |                   |                   |                                                                     
          "x"[unassigned] [0] "+"[unassigned] [0] "y"[unassigned] [0]                                                            
                                                                        
       `));
      });
    });
  });

  describe("right assiciativity", () => {
    const bnf = `
  
            S ::= ( E... "." ) ;
            
            E ::= T "+" T        - PLUS ;
            
            T ::= . "+" .        - PLUS
            
            | .  
            
            ;
          
          `,
          precedenceMap = {
            PLUS: 100
          };

    describe("correctly nested terms", () => {
      const content = "x + y + z.";

      it("results in the requisite parse tree" , () => {
        const parseTreeString = parseTreeStringFromEntriesBNFPrecedenceMapAndContent(entries, bnf, precedenceMap, content);

        assert.isTrue(compareParseTreeStrings(parseTreeString, `
                                              
                                                                                  S [0]                                          
                                                                                    |                                            
                                                 -----------------------------------------------------------------------         
                                                 |                                                                     |         
                                            E [0] (100)                                                       "."[unassigned] [0]
                                                 |                                                                               
                   -------------------------------------------------------------                                                 
                   |                   |                                       |                                                 
                 T [0]        "+"[unassigned] [0]                         T [0] (100)                                            
                   |                                                           |                                                 
          "x"[unassigned] [0]                              -----------------------------------------                             
                                                           |                   |                   |                             
                                                  "y"[unassigned] [0] "+"[unassigned] [0] "z"[unassigned] [0]                    
                                                                    
       `));
      });
    });
  });

  describe("definitions with direct precedence", () => {
    const bnf = `
    
            S ::= ( T ... "." ) ;
            
            T ::= . "+" T - PLUS 
            
                | . "*" T - MULTIPLY
                
                | . ;
          
          `,
          precedenceMap = {
            PLUS: 1,
            MULTIPLY: 2
          };

    describe("correctly nested expressions", () => {
      const content = "1 + 2 * 3.";

      it("results in the requisite parse tree" , () => {
        const parseTreeString = parseTreeStringFromEntriesBNFPrecedenceMapAndContent(entries, bnf, precedenceMap, content);

        assert.isTrue(compareParseTreeStrings(parseTreeString, `
        
                                                                                  S [0]                                          
                                                                                    |                                            
                                                 -----------------------------------------------------------------------         
                                                 |                                                                     |         
                                             T [0] (1)                                                        "."[unassigned] [0]
                                                 |                                                                               
                   -------------------------------------------------------------                                                 
                   |                   |                                       |                                                 
          "1"[unassigned] [0] "+"[unassigned] [0]                          T [0] (2)                                             
                                                                               |                                                 
                                                           -----------------------------------------                             
                                                           |                   |                   |                             
                                                  "2"[unassigned] [0] "*"[unassigned] [0]        T [0]                           
                                                                                                   |                             
                                                                                          "3"[unassigned] [0]                    
    
        `));
      });
    });

    describe("incorrectly nested expressions", () => {
      const content = "1 * 2 + 3.";

      it("results in null node" , () => {
        const node = nodeFromEntriesBNFPrecedenceMapAndContent(entries, bnf, precedenceMap, content);

        assert.isNull(node);
      });
    });
  });

  describe("definitions with intervening precedence", () => {
    const bnf = `
          
            S ::= ( T ... "." ) ;
            
            T ::= . "+" A     - PLUS
            
                | . "*" A     - MULTIPLY
                
                | . ;
            
            A ::= T           - ;
          
          `,
          precedenceMap = {
            PLUS: 1,
            MULTIPLY: 2
          };

    describe("correctly nested expressions", () => {
      const content = "1 + 2 * 3.";

      it("results in the requisite parse tree" , () => {
        const parseTreeString = parseTreeStringFromEntriesBNFPrecedenceMapAndContent(entries, bnf, precedenceMap, content);

        assert.isTrue(compareParseTreeStrings(parseTreeString, `
        
                                                                                  S [0]                                          
                                                                                    |                                            
                                                 -----------------------------------------------------------------------         
                                                 |                                                                     |         
                                             T [0] (1)                                                        "."[unassigned] [0]
                                                 |                                                                               
                   -------------------------------------------------------------                                                 
                   |                   |                                       |                                                 
          "1"[unassigned] [0] "+"[unassigned] [0]                          A [0] ( )                                             
                                                                               |                                                 
                                                                           T [0] (2)                                             
                                                                               |                                                 
                                                           -----------------------------------------                             
                                                           |                   |                   |                             
                                                  "2"[unassigned] [0] "*"[unassigned] [0]      A [0] ( )                         
                                                                                                   |                             
                                                                                                 T [0]                           
                                                                                                   |                             
                                                                                          "3"[unassigned] [0]
                                                                                                              
        `));
      });
    });

    describe("incorrectly nested expressions", () => {
      const content = "1 * 2 + 3.";

      it("results in null node" , () => {
        const node = nodeFromEntriesBNFPrecedenceMapAndContent(entries, bnf, precedenceMap, content);

        assert.isNull(node);
      });
    });
  });

  describe("part choices with direct precedence", () => {
    const bnf = `
          
            S ::= ( T ... "." ) ;
            
            T ::= . ( "+" - PLUS | "*" - MULTIPLY ) T 
            
                | . ;
          
          `,
          precedenceMap = {
            PLUS: 1,
            MULTIPLY: 2
          };

    describe("correctly nested expressions", () => {
      const content = "1 + 2 * 3.";

      it("results in the requisite parse tree" , () => {
        const parseTreeString = parseTreeStringFromEntriesBNFPrecedenceMapAndContent(entries, bnf, precedenceMap, content);

        assert.isTrue(compareParseTreeStrings(parseTreeString, `
        
                                                                                  S [0]                                          
                                                                                    |                                            
                                                 -----------------------------------------------------------------------         
                                                 |                                                                     |         
                                             T [0] (1)                                                        "."[unassigned] [0]
                                                 |                                                                               
                   -------------------------------------------------------------                                                 
                   |                   |                                       |                                                 
          "1"[unassigned] [0] "+"[unassigned] [0]                          T [0] (2)                                             
                                                                               |                                                 
                                                           -----------------------------------------                             
                                                           |                   |                   |                             
                                                  "2"[unassigned] [0] "*"[unassigned] [0]        T [0]                           
                                                                                                   |                             
                                                                                          "3"[unassigned] [0]
                                                                                                              
        `));
      });
    });

    describe("incorrectly nested expressions", () => {
      const content = "1 * 2 + 3.";

      it("results in null node" , () => {
        const node = nodeFromEntriesBNFPrecedenceMapAndContent(entries, bnf, precedenceMap, content);

        assert.isNull(node);
      });
    });
  });

  describe("part choices with intervening precedence", () => {
    const bnf = `
          
            S ::= ( T ... "." ) ;
            
            T ::= . ( "+" - PLUS | "*" - MULTIPLY ) A 
            
                | . 
                
                ;
            
            A ::= T - ;
          
          `,
          precedenceMap = {
            PLUS: 1,
            MULTIPLY: 2
          };

    describe("correctly nested expressions", () => {
      const content = "1 + 2 * 3.";

      it("results in the requisite parse tree" , () => {
        const parseTreeString = parseTreeStringFromEntriesBNFPrecedenceMapAndContent(entries, bnf, precedenceMap, content);

        assert.isTrue(compareParseTreeStrings(parseTreeString, `
        
                                                                                    S [0]                                          
                                                                                      |                                            
                                                   -----------------------------------------------------------------------         
                                                   |                                                                     |         
                                               T [0] (1)                                                        "."[unassigned] [0]
                                                   |                                                                               
                     -------------------------------------------------------------                                                 
                     |                   |                                       |                                                 
            "1"[unassigned] [0] "+"[unassigned] [0]                          A [0] ( )                                             
                                                                                 |                                                 
                                                                             T [0] (2)                                             
                                                                                 |                                                 
                                                             -----------------------------------------                             
                                                             |                   |                   |                             
                                                    "2"[unassigned] [0] "*"[unassigned] [0]      A [0] ( )                         
                                                                                                     |                             
                                                                                                   T [0]                           
                                                                                                     |                             
                                                                                            "3"[unassigned] [0]
                                                                                                                
        `));
      });
    });

    describe("incorrectly nested expressions", () => {
      const content = "1 * 2 + 3.";

      it("results in null node" , () => {
        const node = nodeFromEntriesBNFPrecedenceMapAndContent(entries, bnf, precedenceMap, content);

        assert.isNull(node);
      });
    });
  });
});
