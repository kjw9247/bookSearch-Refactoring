import { Link } from "react-router-dom"

const LoginView = () => {
  return (
    <>
        <div className="row my-5 justify-content-center">
            <div className="col-8 col-md-6 col-lg-4">
                <h3 className="text-center mb-5">로그인</h3>
                <form id="frm" method="post">
                <div className="input-group my-2">
                    <div className="input-group-text">이 메 일</div>
                    <input className="form-control" id="uemail" value="onion@39.com" />
                </div>
                <div className="input-group">
                    <div className="input-group-text">비밀번호</div>
                    <input
                    className="form-control"
                    id="password"
                    type="password"
                    value="12345678"
                    />
                </div>
                </form>
                <div className="my-3">
                <button id="default" type="button" className="btn btn-success w-100">로그인</button>
                </div>
                <div className="my-3">
                <button id="google" type="button" className="btn btn-primary w-100">Google</button>
                </div>
                <div className="my-3">
                <button onClick="kakaoLogin(event)" type="button" style={{"border" : "none", "background" : "none", "padding" : 0, "outline" : "none"}}>Kakao</button>
                    <img src="/images/kakao_login/ko/kakao_login_medium_wide.png" alt="카카오로그인" />
                </div>
                <div className="text-end mt-3"><Link href="/join">회원가입</Link></div>
            </div>
        </div>
    </>
  )
}

export default LoginView