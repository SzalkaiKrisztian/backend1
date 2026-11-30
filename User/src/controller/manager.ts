import mysql from "mysql2/promise";
import type { ResultSetHeader } from "mysql2/promise";
import config from "../app/config.ts";

enum Rang { User, Admin };

export default interface IUser {
    Rang: Rang,
    vezeteknev: string,
    keresztnev: string,
    email: string,
    telefonszam: number,
    szuletesiDatum: Date,
    regisztracioDatuma: Date,
    jelszo: string
}

export class User implements IUser {
    constructor(user:Partial<IUser>={}){
        this._Rang=user.Rang ?? 0;
        this._vezeteknev=user.vezeteknev ?? '';
        this._keresztnev=user.keresztnev ?? '';
        this._email = user.email ?? '';
        this._telefonszam=user.telefonszam ?? 0;
        this._szuletesiDatum=user.szuletesiDatum ?? new Date("1900-01-01");
        this._regisztracioDatuma=user.regisztracioDatuma ?? new Date("1900-01-01");
        this._jelszo=user.jelszo ?? "";
    }
    private _Rang: Rang;
    public get Rang(): Rang {
        return this._Rang;
    }
    public set Rang(value: Rang) {
        if(!Object.values(value).includes(Rang))
            throw Error("SETTING RANG IS PREHIBITED");
        this._Rang = value;
    }
    private _vezeteknev: string;
    public get vezeteknev(): string {
        return this._vezeteknev;
    }
    public set vezeteknev(value: string) {
        if(value.length>50)
            throw Error("TOO LONG vezeteknev!");
        this._vezeteknev = value;
    }
    private _keresztnev: string;
    public get keresztnev(): string {
        return this._keresztnev;
    }
    public set keresztnev(value: string) {
        if(value.length>50)
            throw Error("TOO LONG keresztnev!");
        this._keresztnev = value;
    }
    private _email: string;
    public get email(): string {
        return this._email;
    }
    public set email(value: string) {
        if(value.length>320 || !value.includes('@'))
            throw Error("INVALID Email!");
        this._email = value;
    }
    private _telefonszam: number;
    public get telefonszam(): number {
        return this._telefonszam;
    }
    public set telefonszam(value: number) {
        if(value.toString().length != 11)
            throw Error("INVALID telefonszam");
        this._telefonszam = value;
    }
    private _szuletesiDatum: Date;
    public get szuletesiDatum(): Date {
        return this._szuletesiDatum;
    }
    public set szuletesiDatum(value: Date) {
        this._szuletesiDatum = value;
    }
    private _regisztracioDatuma: Date;
    public get regisztracioDatuma(): Date {
        return this._regisztracioDatuma;
    }
    public set regisztracioDatuma(value: Date) {
        this._regisztracioDatuma = value;
    }
    private _jelszo: string;
    public get jelszo(): string {
        return this._jelszo;
    }
    public set jelszo(value: string) {
        this._jelszo = value;
    }
    toSQL(): IUser {
        return {
            Rang: this.Rang,
            vezeteknev: this.vezeteknev,
            keresztnev: this.keresztnev,
            email: this.email,
            telefonszam: this.telefonszam,
            szuletesiDatum: this.szuletesiDatum,
            regisztracioDatuma: this.regisztracioDatuma,
            jelszo: this.jelszo
        }
    }
}

export class UserManager{
    public async AllUser():Promise<IUser[] | undefined>{
        try {
            const kapcs = await mysql.createConnection(config);
            const [rows] = await kapcs.query("SELECT * FROM userT;");
            await kapcs.end();
            return rows as IUser[];
        } catch (error) {
            Promise.reject(error);
        }
    }

    public async UserById(id:number) : Promise<IUser | undefined> {
        try {
            const kapcs = await mysql.createConnection(config);
            const [row] = await kapcs.query<ResultSetHeader>("SELECT * FROM userT WHERE userT.ID = ?;",[id]);
            await kapcs.end();
            if(row.affectedRows==0)
                return undefined;
            return row as unknown as IUser;
        } catch (error) {
            Promise.reject(error);
        }
    }

    public async AddUser(user:Partial<IUser>) : Promise<number | undefined>{
        try {
            const kapcs = await mysql.createConnection(config);
            const [row] = await kapcs.query<ResultSetHeader>("INSERT INTO userT SET ?;",[user]);
            await kapcs.end();
            if(row.affectedRows==0)
                return undefined;
            return row.insertId;
        } catch (error) {
            Promise.reject(error);
        }
    }

    public async UpdateUser(id:number, update:Partial<IUser>) : Promise<boolean | undefined>{
        try {
            const kapcs = await mysql.createConnection(config);
            const [row] = await kapcs.query<ResultSetHeader>("UPDATE userT SET ? WHERE userT.ID = ?;",[update,id]);
            await kapcs.end();
            if(row.affectedRows==0)
                return false;
            return true;
        } catch (error) {
            Promise.reject(error);
        }
    }

    public async DeleteUser(id:number) : Promise<void | undefined>{
        try {
            const kapcs = await mysql.createConnection(config);
            const [row] = await kapcs.query<ResultSetHeader>("DELETE FROM userT WHERE userT.ID = ?;",[id]);
            await kapcs.end();
            if(row.affectedRows==0)
                return Promise.reject("NOT FOUND");
        } catch (error) {
            Promise.reject(error);
        }
    }
}