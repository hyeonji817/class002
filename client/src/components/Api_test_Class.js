import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

class Api_test_Class extends Component {
  state = {
    responseText: 'null',
  };
  
//페이지 로드시 실행 GET TEST
componentDidMount() {
  this.callApi()
}

callApi = async () => {
  try {
    const response = await fetch('/apiUsers');
    const body = await response.json();
    this.setState({responseText : body.message})
    if (response.status !== 200) throw Error(body.message);
    return body;
  } catch (error) {
    alert(error)
  }
};

// post 호출하기 버튼 클릭시 node api post 호출
submitClick = () => {
  axios.post('/apiUsers', {
  })
  .then( response => {
      this.setState({responseText : response.data.message});
  })  
}

render() {
    return (
      <>
        <div>
        <h2>클래스 컴포넌트 API 테스트</h2>
          <button className="api_button1" type="submit" onClick={this.callApi}>get 호출</button>
          <button className="api_button2" type="submit" onClick={this.submitClick}>post 호출</button>
          <Link to={'/Api_test_Function'}><h3>[Go to Function Component]</h3></Link>
        </div>
        <h1>
          {this.state.responseText}
        </h1>
      </>
    );
  }
}

export default Api_test_Class;