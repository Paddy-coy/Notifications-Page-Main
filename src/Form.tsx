// import { useForm } from "react-hook-form"

// type FormData = {
//   name : string, 
//   email:string,
//   password:string
// }

// const Form = () => {
//    const {register, handleSubmit, formState:{errors}} = useForm<FormData>()


//    const onSubmit = (data:FormData) => {
//     console.log(data)
//    }


//    return <div>
//      <form onSubmit={handleSubmit(onSubmit)}>
//        <div>
//       <label htmlFor="name">
//         Name :
//       </label>
//       <input type="text" id="name" {...register("name",{required:"Name is required", minLength:{
//         value:6,
//         message :"Name must be up to 6 characters"
//       }})} className="border-2 rounded-lg p-1  border-green-600 m-3" placeholder="Enter your name"/>

//       {errors.name && <p className="text-red-600">{errors.name.message}</p>}
//        </div>

//        <div>
//         <label htmlFor="email">Email:</label>
//         <input type="email" id="email" {...register("email",{
//           required : "Email is required",
//           pattern : {
//             message : "Invalid Email",
//             value :/^[^\s@]+@[^\s@]+\.[^\s@]+$/
//           }
//         })} className="border-2 rounded-lg p-1  border-green-600 m-3" placeholder="Enter your email"/>

//       {errors.email && <p className="text-red-600">{errors.email.message}</p>}


//        </div>

//        <div>
//         <label htmlFor="password">Password :</label>
//         <input type="password" id="password" {...register("password", {required:"Password is required", minLength:{
//           message:"Password must be at least 6 characters",
//           value:6
//         }})} className="border-2 rounded-lg p-1  border-green-600 m-3" placeholder="Enter your password"/>

//        {errors.password && <p className="text-red-600">{errors.password.message}</p>}


//        </div>

//        <button type="submit" className="bg-blue-600 w-32 rounded-lg cursor-pointer text-white p-4 ms-8">
//         Submit DAta
//        </button>
  
//      </form>
    
//    </div>
// }

// export default Form