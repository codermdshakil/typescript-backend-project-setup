import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { UserServices } from "./user.service";

const createUser = catchAsync( async (req:Request, res:Response) => {

  
  const result = await UserServices.createUser(req.body);
   
  sendResponse(res, {
    statusCode:StatusCodes.CREATED,
    success:true,
    message:"User created Successfully!",
    data:result
  })

 
})


export const UserController = {
  createUser
  
}

