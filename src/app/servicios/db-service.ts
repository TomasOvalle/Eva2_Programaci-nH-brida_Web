import { Injectable } from '@angular/core';
import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection} from '@capacitor-community/sqlite';
import { Cita } from '../modelo/citas';
import { Capacitor } from '@capacitor/core';

@Injectable({
  providedIn: 'root',
})
export class DbService {
  private sqlite: SQLiteConnection = new SQLiteConnection(CapacitorSQLite)
  public db!: SQLiteDBConnection
  platform: string = "";
  iniciado: boolean = false 
  
  public readonly DB_NAME = "citas_db"
  private readonly DB_VERSION = 1
  private readonly DB_ENCRYPTION = false
  private readonly DB_MODE = "no-encryption"
  private readonly DB_READ_ONLY = false

  private readonly DB_TABLE_NAME = "citas"
  private readonly DB_COL_ID = "id"
  private readonly DB_COL_CITA = "cita"  
  private readonly DB_COL_AUTOR = "autor"  

  private readonly DB_SQL_TABLES = `
    CREATE TABLE IF NOT EXISTS ${this.DB_TABLE_NAME}(
      ${this.DB_COL_ID} INTEGER PRIMARY KEY AUTOINCREMENT,
      ${this.DB_COL_CITA} TEXT NOT NULL,
      ${this.DB_COL_AUTOR} TEXT NOT NULL
    );
  `

  constructor() {}

async iniciarPlugin() {
  try {
    console.log("DbService::iniciarPlugin")
    this.platform = Capacitor.getPlatform()

    console.log("DbService::iniciarPlugin platform=" + this.platform)
    
    if(this.platform == "web") {
      await this._iniciarPluginWeb()
    }

    console.log("sqlite::createConnection()")
    const ret = await this.sqlite.checkConnectionsConsistency()
    const isConn = (await this.sqlite.isConnection(this.DB_NAME, this.DB_READ_ONLY)).result;      
    
    if (ret.result && isConn) {
      this.db = await this.sqlite.retrieveConnection(this.DB_NAME, this.DB_READ_ONLY);
    } else {
      this.db = await this.sqlite.createConnection(
        this.DB_NAME, 
        this.DB_ENCRYPTION, 
        this.DB_MODE, 
        this.DB_VERSION, 
        this.DB_READ_ONLY
      );
    }    

    await this.db.open() 
    console.dir(this.db)    

    console.log("db.execute(SQL_TABLES)")
    console.log(this.DB_SQL_TABLES)
    await this.db.execute(this.DB_SQL_TABLES)

    const citas = await this.obtenerTodas()
    if (citas.length === 0) {
      await this.insertar({
        cita: "El éxito consiste en obtener lo que se desea. La felicidad en disfrutar lo que se obtiene.",
        autor: "Ralph Waldo Emerson"
      })
      await this.insertar({
        cita: "Las personas no son recordadas por el número de veces que fracasan, sino por el número de veces que tienen éxito.",
        autor: "Thomas Edison"
      })
    }

    if(this.platform == "web") {
      console.log("DbService::iniciarPlugin::saveStore()")
      await this.sqlite.saveToStore(this.DB_NAME)
    }
    
    this.iniciado = true 
    console.log("DbService::iniciarPlugin COMPLETADO")
  } catch(e) {
    console.error("Error en iniciarPlugin:", e)
  }
}

private async _iniciarPluginWeb(): Promise<void> {
  console.log("DbService::_iniciarPluginWeb")
  await customElements.whenDefined('jeep-sqlite')
  const jeepSqliteEl = document.querySelector("jeep-sqlite")
  if(jeepSqliteEl != null) {
    console.log("DbService::_iniciarPluginWeb::initWebStore")
    await this.sqlite.initWebStore()
    console.log("WebStore inicializado")
  } else {
    throw new Error("No se encontró el elemento jeep-sqlite en el DOM")
  }
}

  async cerrarConexion() {
    await this.db.close() 
  }

  async obtenerTodas(): Promise<Cita[]> {
    const sql = `SELECT * FROM ${this.DB_TABLE_NAME}`
    const resultado = (await this.db.query(sql)).values       
    return resultado ?? []
  }

  async insertar(cita: Cita) {
    const sql = `INSERT INTO ${this.DB_TABLE_NAME}(${this.DB_COL_CITA}, ${this.DB_COL_AUTOR}) VALUES(?,?)`
    await this.db.run(sql, [cita.cita, cita.autor])
  }

  async actualizar(cita: Cita) {
    const sql = `UPDATE ${this.DB_TABLE_NAME} SET ${this.DB_COL_CITA} = ?, ${this.DB_COL_AUTOR} = ? WHERE ${this.DB_COL_ID} = ?`
    await this.db.run(sql, [cita.cita, cita.autor, cita.id])
  }

  async eliminar(id: number) {
    const sql = `DELETE FROM ${this.DB_TABLE_NAME} WHERE ${this.DB_COL_ID} = ?`
    await this.db.run(sql, [id])
  }

}
