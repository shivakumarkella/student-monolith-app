import { Router } from 'express';
import { StudentController } from '../controllers/student.controller';

const router = Router();

router.post('/', StudentController.create);
router.get('/', StudentController.getAll);
router.put('/:id', StudentController.update);
router.delete('/:id', StudentController.delete);


export default router;
