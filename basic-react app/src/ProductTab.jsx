import Product from "./Product.jsx";

function ProductTab() {
     let option = ["hi-tech", "durable", "fast"];

    //{Rendering list from array}
    // let option3 = [<li>"hi-tech"</li>, <li>"durable"</li>, <li>"fast"</li>];

    //Rendering objects from array
    // let option2 = { a: "hi-tech", b: "durable", c: "fast" };
    return (
        <>
            <Product title="Phone" price={25000} />
            <Product title="Laptop" price={60000} />
            <Product title="Camera" price={100000} />
        </>
    );
}

export default ProductTab;