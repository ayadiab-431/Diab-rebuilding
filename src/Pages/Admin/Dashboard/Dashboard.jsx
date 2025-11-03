import { getProducts } from "../../../Services/api";


export default function Dashboard() {

    const getProduct = () => {
    try {
        getProducts();
        console.log("Yes");
    } catch (err) {
        console.log(err);
    }
}
    return (
    <>
        <button onClick={getProduct}>Click</button>
    </>
  )
}
