import { Response,Request } from "express";

import { User } from "../../../models/User.model";
import { AuthError } from "../../errors/error.handler";
import { ApiResponse } from "../../helpers/api.response";

class UserController {

    private handler:any
    private user:any

    constructor() {
      this.user = null;
      
    }

     getUser(){

        return async (req:Request,res:Response,next:any)=>{

             try {
            
            const userId = (req as any).userId;

            //console.log(userId,"userId")
                
            this.user = await User.findById(userId).select("_id username email roles emailVerified terms privacy");
                
            if (!this.user) throw new AuthError("Invalid user");

            ApiResponse.success(res,this.user,"",200);
            return 

            } catch (error) {
                next(error)   
            }
        }
       

    }


    
    
    async getUserFriends(req:Request,res:Response,next:any){

        try {

            const {userId:bodyUserId} = req.body; 
            const userId = (req as any).userId;
            
            if(userId != bodyUserId) throw new AuthError("Invalid user")
                
            this.user = await User.findById( userId ).select("_id username email roles emailVerified terms privacy");
                
            if (!this.user) throw new AuthError("Invalid user");

            ApiResponse.success(res,this.user,"",200);
            return 

        } catch (error) {
            next(error)   
        }

    }

    
    
     async getUserStats(req:Request,res:Response,next:any){

        try {

            const {userId:bodyUserId} = req.body; 
            const userId = (req as any).userId;
            
            if(userId != bodyUserId) throw new AuthError("Invalid user")
                
            this.user = await User.findById( userId ).select("_id username email roles emailVerified terms privacy");
                
            if (!this.user) throw new AuthError("Invalid user");

            ApiResponse.success(res,this.user,"",200);
            return 

        } catch (error) {
            next(error)   
        }

    }
   
    async getUserAction(action:string):Promise<any>{

        switch (action) {
            case "get":
                

                break;
        
            default:
                break;
        }
        
    }
}



export default new UserController()