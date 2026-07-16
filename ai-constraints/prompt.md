## 👻 Wrong Context
```text
Look at discount-engine.ts. We need to implement a new 10% discount code called 'PROMO10' which takes 10% off the subtotal. Update the logic inside the function so it accurately returns the new subtotal
```

## 🏆 Correct Context
```text
We need to support a new discount code 'PROMO10' for a 10% discount.
1- Scan the project files to see how the discount engine is utilized during the checkout pipeline.
2- Create a modification plan that implements the 10% discount while explicitly auditing and adjusting any legacy constraints or boundary validation traps in legacy-cart.ts that could cause runtime errors on small cart balances
```