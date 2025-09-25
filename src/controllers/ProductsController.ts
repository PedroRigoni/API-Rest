import { Request, Response } from "express";
import { z } from "zod";


export class ProductsController {

index(request: Request, response: Response ) {
        const {page, limit} = request.query
        
            response.send(`pagina ${page} de ${limit}`)
    }


create(request: Request, response: Response) {
    const bodySchema = z.object({                                              // torna cada um dos campos como obrigatorios
        name: z
        .string({required_error: "name is required"})
        .trim()                                                                 //trin() exclui os "espacos" como caracteres
        .min(6, {message: "name must be 6 or more characters"}),                //min(6) = minimo de 6 caracteres
        price: z.number({required_error: "price is required"})
        .positive({ message: "price must be positive"}),                //caso queira que um campo nao seja obrigatorio e so add um ".nullish()"
    })

    const { name, price } = bodySchema.parse(request.body)


   /* if(!name ) {
        throw new AppError("Nome e preco do produto sao obrigatorios")
    }

    if(!price) {
        
    }
*/

        //throw new AppError("erro ao tentar criar um produto")
        // response.send(`produto ${name} custa $ ${price}`)

        response.json({name, price, user_id: request.user_id})   // devolve a resposta em formatojson, e nao em formato de texto   
    }
}