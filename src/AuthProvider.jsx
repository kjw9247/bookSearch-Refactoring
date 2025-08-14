import React from 'react'
import { Navigate } from 'react-router-dom';
// 이 프로젝트는 맴버쉽 플랫폼으로 인증이 없이는 입장이 불가하다
const AuthProvider = ({children}) => {
  console.log('AuthProvider 경유');
  // 토큰 확인하기
  // 토큰을 확인하여 null인경우 로그인 화면으로 강제한다
  const token = window.localStorage.getItem("token")
  // 토큰이 null인가?
  // 네 - 로그인 화면으로 이동
  // 토큰값이 null이면 false 토큰 값이 null이면 로그인을 안했다
  if(!token){
    console.log("token이null일 때");
    return <Navigate to="/" />
  } 
  // 토큰이 있다면 (js에서 0이 아니면 모두 true)
  return children
}// end of AuthProvider

export default AuthProvider