
export default function Login() {
  return (
    <div className="flex justify-center h-dvh bg-blue-300">
        <div className="container w-full h-dvh flex justify-center items-center">
            <div className="bg-black text-white w-[90%] h-[95%] md:w-120 md:h-120 lg:w-120 lg:h-120 rounded-2xl shadow-2xl shadow-black flex flex-col items-center gap-5">
                <img src='https://media.wired.com/photos/65e83cc9b8ffa5f8fa84c893/3:2/w_1600,c_limit/wired-uk-google-watching.jpg' width={250} alt="" />
                <h1 className="text-[23px] font-bold">User Login</h1>
                <input className="inpu form-control w-62.5 h-10 border-0  border-b border-b-blue-300 rounded-[7px]" placeholder="Email ID" type="email" />
                <input className="inpu form-control w-62.5 h-10  border-0 border-b border-b-blue-300 rounded-[7px]" placeholder="Password" type="password" />
                <div className="flex gap-2">
                <input type="checkbox"id="swop" />
                <label htmlFor="swop">اظهار كلمة المرور</label>
                </div>
                <button className="btn btn-info w-30 ">Login</button>
            </div>
        </div>
    </div>
  )
}
