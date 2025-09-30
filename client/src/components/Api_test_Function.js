import React from 'react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from "react";
import axios from 'axios';

const Api_test_Function = () => {
  const [responseText, setResponseText] = useState(null);

  useEffect(() => {
    callApi();
  }, []);   // [] : deps

  const callApi = async () => {
    try {
      const response = await fetch('/apiUsers');    // fetch는 아무것도 안 쓰면 get으로 실행됨
      const body = await response.json();
      setResponseText(body.message);
      if (response.status !== 200) throw Error(body.message);
      return body;
    } catch (error) {
      alert(error)
    }
  };

  // post 호출하기 버튼 클릭시 node api post 호출
  const submitClick = () => {
    axios.post('/apiUsers', {
    })
    .then( response => {
      setResponseText(response.data.message);
    })  
  }

  return (    // 먼저 실행됨
    <>
      <div>
      <h2>함수형 컴포넌트 API 테스트</h2>
        <button className="api_button1" type="submit" onClick={callApi}>get 호출</button>
        <button className="api_button2" type="submit" onClick={submitClick}>post 호출</button>
        <Link to={'/Api_test_Class'}><h3>[Go to Class Component]</h3></Link>
      </div>
      <h1>
        {responseText}
      </h1>
    </>
  );
}

export default Api_test_Function;