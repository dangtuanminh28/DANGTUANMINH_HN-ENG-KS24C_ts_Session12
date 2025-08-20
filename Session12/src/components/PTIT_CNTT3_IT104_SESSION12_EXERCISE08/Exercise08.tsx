import Footer from "./Footer";
import Header from "./Header";
export default function Bai8() {
    return (
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }}>
            <thead>
                <Header></Header>
            </thead>
            <tbody>
                <Footer></Footer>
            </tbody>
        </table>
    )
}