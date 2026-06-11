import Form from "@/components/login/Form";

const SignUp = () => {
  return (
    <div className="w-full h-screen flex items-center text-center flex-col py-20 px-5">
      <h1 className="font-bold text-4xl">CAMIOCA</h1>
      <p>Intelligent Service</p>

      <Form authType="signUp" />
    </div>
  );
};

export default SignUp;
