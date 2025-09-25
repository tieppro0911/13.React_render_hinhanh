import "./App.css";
import demopic from "../src/assets/img/1.jpg";
let today = new Date().toLocaleDateString();
let time = new Date().toLocaleTimeString();
const welcome = ["Chào mừng ", "Hello world", "Học react"];

function ranDomTitle() {
  return Math.floor(Math.random() * welcome.length);
}
function Header() {
  const title = welcome[ranDomTitle()];
  return (
    <>
      <h1>{title}</h1>
      <p>
        Hôm nay là : <strong>{today}</strong>
        Thời gian hiện tại {""}
        <strong>{time}</strong>
      </p>
    </>
  );
}
const ten = "tiệp";
const dn = true;
const person = {
  name: "tiệp",
  tuoi: 22,
};
function DinamicValue() {
  return (
    <>
      <h2>Chào :{ten}</h2>
      {/* có thể chèn biểu thức nhưng không thể chèn câu lệnh */}
      <p> kết quả:{1 + 1 + 1}</p>
      {/* Có thể dùng  toán tử 3 ngôi */}
      <p>{dn ? "bạn đã đăng nhập" : "bạn chưa đăng nhập"}</p>
      {/* chèn thuộc tính đối tượng */}
      <p>
        Tên:{person.name}, tuổi: {person.tuoi}
      </p>
      {/* 5. Chèn hình ảnh */}
      <img src={demopic} alt="" />
    </>
  );
}
function App() {
  return (
    <>
      <Header />
      <DinamicValue />
    </>
  );
}

export default App;
