import {createSlice} from '@reduxjs/toolkit';

const initialState={
    users:[
        {
            id:1,
            name:'Admin',
            email:'admin@clinic.com',
            password:'123456',
        },
    ],
    user:null,
    isAuthenticated:false,
    error:null,
    resetMessage:null,
};

const authSlice=createSlice({
    name:'auth',
    initialState,
    reducers:{
        login:(state,action)=>{
            const {email,password}=action.payload;
            const found=state.users.find(
                (u)=>u.email===email.trim() && u.password===password
            );
            if (found) {
                state.user={id:found.id,name:found.name,email:found.email};
                state.isAuthenticated=true;
                state.error=null;
            } else{
                state.error="Wrong email or password";
            }
        },

        register:(state,action)=>{
            const {name,email,password} = action.payload;
            const exists = state.users.filter((u)=>u.email === email.trim());

            if(exists.length>0){
                state.error="Email already used";
                return;
            }

            const newUser = {
                id:Date.now(),
                name:name.trim(),
                email:email.trim(),
                password,
            };
            state.users.push(newUser);
            state.user={id:newUser.id,name:newUser.name,email:newUser.email};
            state.isAuthenticated=true;
            state.error=null;
        },

        resetPassword:(state,action)=>{
            const {email,newPassword}=action.payload;
            const found=state.users.find((u)=>u.email===email.trim());

            if(!found){
                state.error='Email not found';
                state.resetMessage=null;
                return;
            }
            if(newPassword){
                found.password=newPassword;
                state.resetMessage='Password updated!';
            }else {
                state.resetMessage='Reset link sent to your email';
            }
            state.error=null;
        },

        logout:(state)=>{
            state.user=null;
            state.isAuthenticated=false;
            state.error=null;
        },

        clearMessages:(state)=> {
            state.error=null;
            state.resetMessage=null;
        },
    },
});

export const {login,register,resetPassword,logout,clearMessages}=authSlice.actions;
export default authSlice.reducer;