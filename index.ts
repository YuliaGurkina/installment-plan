  type SaleParams = {
      price: number;
      discount: number;
      isInstallment?: boolean; // Optional property
      months: number
    };

const totalPrice = ({ price, discount, isInstallment = false, months }: SaleParams): number => {
    let newPrice: number = price - (price / 100  * discount);
    if (isInstallment) {
        newPrice = Math.ceil(newPrice / 12);
    }
    return newPrice;
};

const price = totalPrice({ price: 100000, discount: 25, isInstallment: true, months: 12 });
console.log(price); // 6250