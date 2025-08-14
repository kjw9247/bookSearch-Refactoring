import { useEffect, useState } from "react"
import Footer from "../include/Footer"
import Header from "../include/Header"
import axios from "axios"

const HomePage = ({isTokenExpired}) => {
  const [books, setBooks] = useState([])
  const [title, setTitle] = useState('자바')
  useEffect(()=>{
    const asyncDB = async() => {
      const params = {
        'target': 'title',
        'query': document.querySelector("#query").value,
        'page': 1,
        'size': 6
      }
      console.log(params);
      try {
        const res = await axios({
          method: "get",
          url: 'https://dapi.kakao.com/v3/search/book',
          headers: { 
            'Authorization': 'KakaoAK ac8481e5c39e26462dda5a549b1aaa39'
          },
          params: params
        })
        console.log(res.data.documents);
        console.log(res.data.meta);
        console.log(res.data.meta.total_count);
        console.log(res.data.meta.is_end);
        const total = res.data.meta.total_count
        const isEnd = res.data.meta.is_end
        const pageNumber = Math.ceil(total/6) // 전체 페이지수
        console.log(isEnd);
        console.log(pageNumber);
        setBooks(res.data.documents)
      } catch (error) {
        console.error("도서정보 조회 실패", error);
      }
    }// end of asyncDB
    asyncDB()
  },[])
  console.log(books);
  console.log(books.documents);
  const handleSearch = (value) => {
    setBooks(value)
  }
  return (
    <>
      <Header isTokenExpired={isTokenExpired} />
      <div className="row mt-5 justify-content-end">
        <div className="col-6 col-md-4">
      {/* 검색 키워드 전송하기 */}
            <form name="frm">
              <div className="input-group">
                <input type="text" id="query" className="form-control" onChange={(e)=>{setTitle(e.target.value)}} value={title}/>
                <button type="button" className="btn btn-success" onClick={handleSearch}>검색</button>
              </div>
            </form>
      {/* 검색 키워드 전송하기 */}
        </div>
      </div>
      <hr />
      <ul style={{ listStyle: "none", padding: 0, display: "flex", gap: "20px", flexWrap: "wrap"}}>
        {books.map((book, index) => (
          <li key={index}>
            <img src={book.thumbnail} alt={book.title} style={{
              width: "200px", // 썸네일 가로 크기
              height: "300px", // 썸네일 세로 크기
              objectFit: "cover", // 이미지 잘림 방지
              display: "block",
              marginBottom: "8px" // 이미지와 제목 사이 간격
            }} 
            />
            <div className="ellipsis mt-2" style={{
              fontSize: "14px" ,
              width: "120px",
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
              marginBottom: "4px",
              textAlign: "center"
            }}>
              {book.title}</div>
            <div style={{ fontSize: "20px", textAlign: "center", color: "blue" }}>{book.price}</div>
          </li>
        ))}
      </ul>
      <Footer />
    </>
  )
}

export default HomePage