export class Helper {

    static convertPriceToNumber(price: string): number {
        const cleaned = price.replace(/[^0-9.]/g, '');
        return parseFloat(cleaned);

    }

    static getProductDetails() {
        return {
            productName: "Macbook Pro",
            productQuantity: "1",
            totalPrice: "2000"
        };
    }

    static getLoginDetails() {
        return{
                  email: "pavanol@xyz.com",
                passWord: "test@123"
        };
    }

     
    }