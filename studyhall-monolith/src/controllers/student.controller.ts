import { Request, Response } from 'express';
import { StudentService } from '../services/student.service';
import { CreateStudentDTO, UpdateStudentDTO } from '../dto/student.dto';
import { Success, Failure } from '../utils/response';

const service = new StudentService();

export const StudentController = {
  // create: async (req: Request, res: Response) => {
  //   try {
  //     const payload = req.body;

  //     if (!payload.name || !payload.email || !payload.phone) {
  //       return res.status(400).json({
  //         success: false,
  //         message: 'Missing required fields: name, email, phone'
  //       });
  //     }

  //     const result = await service.create(payload);
  //     return res.status(201).json({ success: true, data: result });
  //   } catch (err) {
  //     return res.status(500).json({
  //       success: false,
  //       message: (err as Error).message,
  //     });
  //   }
  // },

  create: async (req: Request, res: Response) => {
  try {
    const parsed = CreateStudentDTO.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json(Failure(parsed.error.issues[0].message));
    }

    const result = await service.create(parsed.data);
    return res.status(201).json(Success(result, "Student created"));
  } catch (err) {
    return res.status(500).json(Failure((err as Error).message, 500));
  }
},

  // getAll: async (req: Request, res: Response) => {
  //   try {
  //     const students = await service.getAll();
  //     return res.json({ success: true, data: students });
  //   } catch (err) {
  //     return res.status(500).json({
  //       success: false,
  //       message: (err as Error).message,
  //     });
  //   }
  // },

  getAll: async (req: Request, res: Response) => {
  try {
    const result = await service.getAll();
    return res.json(Success(result));
  } catch (err) {
    return res.status(500).json(Failure((err as Error).message, 500));
  }
},


//   update: async (req: Request, res: Response) => {
//   try {
//     const id = Number(req.params.id);
//     const payload = req.body;

//     const updated = await service.update(id, payload);
//     if (!updated) {
//       return res.status(404).json({ success: false, message: "Student not found or no fields provided" });
//     }

//     return res.json({ success: true, data: updated });
//   } catch (err) {
//     return res.status(500).json({ success: false, message: (err as Error).message });
//   }
// },

update: async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const parsed = UpdateStudentDTO.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json(Failure(parsed.error.issues[0].message));
    }

    const updated = await service.update(id, parsed.data);
    if (!updated) {
      return res.status(404).json(Failure("Student not found"));
    }

    return res.json(Success(updated, "Student updated"));
  } catch (err) {
    return res.status(500).json(Failure((err as Error).message, 500));
  }
},


// delete: async (req: Request, res: Response) => {
//   try {
//     const id = Number(req.params.id);

//     const deleted = await service.delete(id);
//     if (!deleted) {
//       return res.status(404).json({ success: false, message: "Student not found" });
//     }

//     return res.json({ success: true, message: "Student deleted successfully" });
//   } catch (err) {
//     return res.status(500).json({ success: false, message: (err as Error).message });
//   }
// }

delete: async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const deleted = await service.delete(id);
    if (!deleted) {
      return res.status(404).json(Failure("Student not found"));
    }

    return res.json(Success(null, "Student deleted"));
  } catch (err) {
    return res.status(500).json(Failure((err as Error).message, 500));
  }
}
};
