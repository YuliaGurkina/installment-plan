"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const totalPrice = ({ price, discount, isInstallment = false, months }) => {
    let newPrice = price - (price / 100 * discount);
    if (isInstallment) {
        newPrice = Math.ceil(newPrice / 12);
    }
    return newPrice;
};
const price = totalPrice({ price: 100000, discount: 25, isInstallment: true, months: 12 });
console.log(price);
//# sourceMappingURL=index.js.map