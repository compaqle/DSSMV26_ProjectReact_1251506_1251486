module.exports = {
  root: true,
  extends: '@react-native',
  rules: {
    curly: ['error', 'all'],
    'no-nested-ternary': 'error',
    'no-unneeded-ternary': 'error',
    'no-cond-assign': 'error',
    'no-labels': 'error',
    'no-sequences': 'error',
    'no-void': 'error',
    'no-implicit-coercion': 'error',
    'no-restricted-syntax': [
      'error',
      {
        selector: 'ConditionalExpression',
        message: 'S-01: sem ternário, usa if/else.',
      },
      {
        selector: 'ChainExpression',
        message: 'S-02: sem ?., verifica explicitamente.',
      },
      {
        selector: 'LogicalExpression[operator="??"]',
        message: 'S-03: sem ??, usa if.',
      },
      {
        selector: 'ArrowFunctionExpression[body.type!="BlockStatement"]',
        message: 'S-08: corpo de bloco com return explícito.',
      },
    ],
  },
};
