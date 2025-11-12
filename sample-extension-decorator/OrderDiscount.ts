import { response } from "sdk/http";
import { extensions } from "sdk/extensions";

const orderExtensions = await Promise.resolve(extensions.load('order-extension-point'));

let discount = 0;
for (let i = 0; i < orderExtensions?.length; i++) {
    discount += orderExtensions[i].getDiscount();
}

response.setContentType("application/json");
response.println(JSON.stringify("Discount: " + discount));
response.flush();
response.close();