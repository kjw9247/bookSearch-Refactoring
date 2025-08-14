import { jwtDecode } from 'jwt-decode';
import React, { useEffect, useState } from 'react'
//이 콤포넌트는 다른 것과는 화면이 제공되지 않는다는 점이 다르다
const IsTokenExpiration = (token) => {
  const [isTokenExpired, setIsTokenExpired] = useState(false)
  //사용자 응답 여부를 추적하기 - 상태관리
  const [isUserResponded, setIsUserResponded] = useState(false)
  //App컴포넌트 토큰의 파기 여부 체크하는 로직을 경유했다고 알린다.
  const [isCheck, setIsCheck] = useState(true)
  console.log(token);
  //props로 넘어온 토큰값이 다르면 매번 체크해야 합니다.
  useEffect(()=>{
    //토큰이 없다면?
    if(!token){
      setIsTokenExpired(true)
      return //if문에서 return을 만나면 함수를 빠져나간다.
    }
    //여기까지 실행 순서가 찾아왔다면 토큰이 있다
    //토큰이 있다면 payload값을 꺼내서  파기되는 시간-현재시간
    //props로 받아온 토큰을 디코딩하기
    const decoded = jwtDecode(token)
    //현재시간을 계산하기
    const currentTime = Date.now() / 1000 //현재시간을 초단위로 변경
    //토큰에 payload에 들어있는 파기시간이 현재 시간보다 작니
    //네 : 파기되었다. 아니요 : 아직 남아있어요 - 로그인 아직 안풀렸다.
    if(decoded.exp < currentTime){
      setIsTokenExpired(true)
    }
    //아니 아직 시간 남아있어요 -로그인이 아직 유지 중이다
    else{
      setIsTokenExpired(false)
      //그렇다면 남은 시간이 얼마나 되나요?
      const remainTime = decoded.exp - currentTime
      //토큰 만료 1분전이고, 사용자가 아직 응답하지 않았다면
      if(remainTime <= 60 && !isUserResponded){
        setIsCheck(false) //false값은 App에서 필요로 한다.
        const userAgreed = window.confirm("토큰을 연장하시겠습니까?")
        //사용자가 응답했음을 표시(확인/취소 여부와 관계없이 )
        isUserResponded(true)
      }
    }
  },[token])
  return isTokenExpired
}

export default IsTokenExpiration