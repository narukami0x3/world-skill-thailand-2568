import { jwtDecode } from "jwt-decode";
import { api } from "./api";
import { usestore } from "./store";

export const useService = () => {
    console.log("congreat Service is running")
    const store = usestore()
    const router = useRouter()
    const http = api()

    async function login(username,password) {
        try {
            const res = await http.post('/login',
                {
                    username: username,
                    password: password
                }
            )
            store.settoken(res.data.auth)
            const token = jwtDecode(res.data.auth)
            switch (token.role){
                case 'Candidate':
                    router.push('/candidate')
                    break
                case 'Judge' :
                    router.push('/judge')
                    break
                case 'Manager' :
                    router.push('/manager')
            }
        } catch (error) {
            console.log(error)
            alert(error.response.data.message)
        }
    }

    async function gettask() {
        try {
            const res = await http.get('/tasks')
            return res.data
        } catch (error) {
            alert(error.response.data.message)
        }
    }

    async function getconfig() {
        try {
            const res = await http.get('/config')
            return res.data
        } catch (error) {
            alert(error.response.data.message)
        }
    }

    async function getsubmission() {
        try {
            const res = await http.get('/my-submission')
            return res.data
        } catch (error) {
            alert(error.response.data.message)
        }
    }


    return {
        login,
        getconfig,
        gettask,
        getsubmission
    }
}