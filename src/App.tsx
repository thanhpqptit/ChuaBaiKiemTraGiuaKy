import {useState} from "react";
import "./App.css";
import Navbar from "./Navbar";
import PostForm from "./PostForm";
import PostList, {BaiViet} from "./PostList";
import {BrowserRouter, Route, Routes} from "react-router-dom";

function App() {
  const [danhSachBaiViet, setDanhSachBaiViet] = useState<BaiViet[]>([
    {
      tieuDe: "Bài 1",
      tacGia: "Nguyễn Văn A",
      ngayDang: "12/11/2025",
      anh: "",
      moTa: "Đây là bài viết 1",
      theLoai: "Công nghệ",
      id: "1",
    },
    {
      tieuDe: "Bài 2",
      tacGia: "Nguyễn Văn B",
      ngayDang: "12/11/2025",
      anh: "",
      moTa: "Đây là bài viết 2",
      theLoai: "Công nghệ",
      id: "2",
    },
  ]);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <PostList
              danhSachBaiViet={danhSachBaiViet}
              setDanhSachBaiViet={setDanhSachBaiViet}
            />
          }
        />
        <Route
          path="/create"
          element={
            <PostForm
              danhSachBaiViet={danhSachBaiViet}
              setDanhSachBaiViet={setDanhSachBaiViet}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
