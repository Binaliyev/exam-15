
import {Router} from "express" ;
import categoryController from "../controllers/category.controller.js";
import tokenGuard from "../guards/check.token.guard.js"
import superAdminGuard from "../guards/super_admin.guard.js"
const categoryRouter = Router() ;


categoryRouter.get('/get/all', categoryController.GET_ALL) ;
categoryRouter.get('/:id', categoryController.GET_BY_ID) ;
categoryRouter.post('/create',tokenGuard,superAdminGuard,categoryController.CREATE) ;
categoryRouter.delete('/:id',tokenGuard,superAdminGuard,categoryController.DELETE) ;
categoryRouter.put('/:id',tokenGuard,superAdminGuard,categoryController.UPDATE) ;


export default categoryRouter ;
