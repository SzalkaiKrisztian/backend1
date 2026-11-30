import type { Request, Response } from "express";
import { User, UserManager } from "./manager.ts";
import type IUser from "./manager.ts";

export const getDefault = (_req: Request, res: Response) => {
    return res.send("A szerver fut!");
}

export const getAllUser = async (_req: Request, res: Response) => {
    try {
        const UM: UserManager = new UserManager();
        return res.json(await UM.AllUser());
    } catch (error) {
        return res.status(404).send("Gond a szerverrel!");
    }
}

export const getUserById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const UM: UserManager = new UserManager();
        const user: IUser | undefined = await UM.UserById(parseInt(id as string));
        if (user === undefined)
            return res.status(404).send("NOT FOUND");
        else
            return res.json(user);
    } catch (error) {
        return res.status(500).send("SERVER ERROR");
    }
}

export const postAddUser = async (req: Request, res: Response) => {
    try {
        if (!req.body || typeof req.body !== "object" || req.body.id || req.body.Rang
            || !req.body.vezeteknev || !req.body.keresztnev
            || !req.body.email || !req.body.telefonszam
            || !req.body.szuletesiDatum || req.body.regisztracioDatuma || !req.body.jelszo
            || !Object.keys(req.body).every(key => ["vezeteknev", "keresztnev", "email", "telefonszam", "szuletesiDatum", "jelszo"].includes(key))
        )
            throw Error("INCORRECT KEYS OR EMPTY FIELDS!");
        const user: User = new User(req.body);

        const UM: UserManager = new UserManager();
        const id: number | undefined = await UM.AddUser(req.body);
        if (id === undefined)
            return res.status(404).send("FAILED ADD");
        else
            return res.status(201).send("ADDED SUCCESSFULLY");
    } catch (error) {
        return res.status(400).send(`BAD REQUEST ${error}!`)
    }
}

export const putchUpdateUser = async (req: Request, res: Response) => {
    try {
        if (!req.body || typeof req.body !== "object" || req.body.id || req.body.Rang || req.body.regisztracioDatuma ||
            !Object.keys(req.body).every(key => ["vezeteknev", "keresztnev", "email", "telefonszam", "szuletesiDatum", "jelszo"].includes(key))
        )
            throw Error("INCORRECT KEYS OR EMPTY FIELDS");
        const user: User = new User(req.body);

        const { id } = req.params;
        const UM: UserManager = new UserManager();
        const success: boolean | undefined = await UM.UpdateUser(parseInt(id as string), req.body);
        if (success === false)
            return postAddUser(req, res);
        else
            return res.status(200).send("UPDATED SUCCESSFULLY!");
    } catch (error) {
        return res.status(404).send("BAD REQUEST");
    }
}

export const deleteDeleteUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const UM: UserManager = new UserManager();
        await UM.DeleteUser(parseInt(id as string));
        return res.status(204).send("NO CONTENT INDEED!");
    } catch (error) {
        return res.status(404).send(error);
    }
} 