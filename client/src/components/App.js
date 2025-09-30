import React, { Component } from 'react';
// npm install 명령어로 설치한 패키지들을 import해 필요한 기능들을 나열한다.
import { Routes, Route } from "react-router-dom";

// 개발자가 추가한 컴포넌트, css파일 등의 경로를 import한다.
// css : 최상위 컴포넌트인 App.js에 추가된 css소스는 모든 자식 컴포넌트에 적용된다.
import '../css/new.css';

// 헤더 
import HeaderAdmin from './Header/Header admin';

// 푸터
import Footer from './Footer/Footer';

// 로그인
import LoginForm from './LoginForm';

//Api Test (Class형 컴포넌트)
import Api_test_Class from './Api_test_Class';
//Api Test (함수형 컴포넌트)
import Api_test_Function from './Api_test_Function';

class App extends Component {

  render () {
    return (
      <div className="App">
        <HeaderAdmin/> 
        <Routes>
          <Route path='/' element={<LoginForm />} />
          <Route path='/login' element={<LoginForm />} />
          <Route path='/Api_test_Class' element={<Api_test_Class />} />
          <Route path='/Api_test_Function' element={<Api_test_Function />} />
        </Routes>
        <Footer 
            footer_address={this.props.footer_address} 
            footer_tel={this.props.footer_tel}  
            footer_email={this.props.footer_email} 
            footer_mobile={this.props.footer_mobile} 
        />
      </div>
      
    );
  }
}

App.defaultProps = {
  footer_address: '[34234] 서울특별시 강남구 삼성동 111-114',
  footer_tel: '02-1234-5678',
  footer_email: 'ljung5@naver.com',
  footer_mobile: '010-1234-4567',
};

export default App;