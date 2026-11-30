import { createTicket } from '../controllers/tickets/create.js'
import { index } from '../controllers/tickets/index.js'
import { updateTicket } from '../controllers/tickets/update.js'
import { updateStatus } from '../controllers/tickets/updateStatus.js'
import { remove } from '../controllers/tickets/remove.js'

export const tickets = [
    {
        method: "GET",
        path: "/tickets",
        controller: index
    },
    {
        method: "POST",
        path: "/tickets",
        controller: createTicket
    },
    {
        method: "PUT",
        path: "/tickets/:id",
        controller: updateTicket
    },

    {
        method: "PATCH",
        path: "/tickets/:id/close",
        controller: updateStatus
    },
    {
        method: "DELETE",
        path: "/tickets/:id",
        controller: remove,
    }
]