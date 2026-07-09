// 세션 체크를 위한 공통 함수
function checkLoginSession() {
    $.ajax({
        type: 'GET',
        url: '/api/check-session', // 서버에서 세션을 확인하는 API
        success: (response) => {
            // 세션이 존재하면 아무 일도 안 함
            console.log("로그인된 사용자:", response.userName);
        },
        error: (error) => {
            // 401 에러(세션 만료/없음)가 발생하면 로그인 페이지로 이동
            if (error.status === 401) {
                alert("로그인이 필요한 페이지입니다.");
                window.location.href = "/login";
            }
        }
    });
}

// 페이지 로드 시 바로 체크
$(document).ready(() => {
    // 로그인/회원가입 페이지는 체크 예외 처리 필요 (이게 없으면 무한 루프)
    const currentPath = window.location.pathname;
    if (currentPath !== '/login' && currentPath !== '/signup') {
        checkLoginSession();
    }
});