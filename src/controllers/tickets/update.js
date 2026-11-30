export function updateTicket({ req, res, database }) {
   const { id } = req.params
   const { equipment, description, status } = req.body

   database.update('tickets', id, { equipment, description, status, updated_at: new Date() })

   return res.writeHead(200).end()
}