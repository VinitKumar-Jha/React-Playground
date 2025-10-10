import "./Product.css";

function Product({ title, price, features }) {
    // const list = features.map((feature) => <li>{feature}</li>);
    // if (price > 30000) {
    //     return (
    //         <div className="Product">
    //             <h3>{title}</h3>
    //             <h5>Price : {price}</h5>
    //             <p>Dispount of 5%</p>
    //             {/* <p>{features.map((feature) => <li>{feature}</li>)}</p> */}
    //         </div >
    //     );
    // } else {
    //     return (
    //         <div className="Product">
    //             <h3>{title}</h3>
    //             <h5>Price : {price}</h5>
    //         </div >
    //     );
    // }

    // let isDiscount = price > 30000 ? "Discount of 5%" : "";
    let isDiscount = price > 30000;
    let style = { backgroundColor: isDiscount ? "pink" : null };
    return (
        <div className="Product" style={style}>
            <h3>{title} </h3>
            <h5>Price : {price}</h5>
            {isDiscount&& <p>Discount of 5%</p>}
            {/* <p>{isDiscount}</p> */}
            {/* {price > 30000 ? <p>Discount of 5%</p> : null} */}
            {/* <p>Dispount of 5%</p> */}
            {/* <p>{features.map((feature) => <li>{feature}</li>)}</p> */}
        </div >

    );
}

export default Product;