
import { makeId, readJsonFile } from "./util.service.js"
const bugs = readJsonFile('data/bugs.json')
import fs from 'fs'

export const bugsService = {
    query,
    getById,
    remove,
    save
}

function query() {
    return Promise.resolve(bugs)
}

function getById(bugId) {
    const bug = bugs.find((bug) => bug._id === bugId)
    if (!bug) return Promise.reject(`Couldn't find bug with id:${bugId}`)
    return Promise.resolve(bug)
}

function remove(bugId) {
    const bugIdx = bugs.findIndex((bug) => bug._id === bugId)
    if (bugIdx === -1) return Promise.reject(`Couldn't find bug with id:${bugId}`)
    bugs.splice(bugIdx, 1) // the car was deleted from the variable "car" but not from the "real data - the file(data/bugs.json)"
    return _saveBugsToFile()
}

function save(bugToSave) { // this is the updated bug already
    if (bugToSave._id) { // edit a existing bug
        const bugIdx = bugs.findIndex(bug => bug._id === bugToSave._id)
        if (bugIdx === -1) return Promise.reject(`Couldn't find car with id:${bugToSave._id}`)
        bugs[bugIdx] = bugToSave
    }
    else { // add a new bug 
        bugToSave._id = makeId()
        bugs.unshift(bugToSave)
    }
    return _saveBugsToFile().then(() => bugToSave)
}

function _saveBugsToFile() {
    return new Promise((resolve, reject) => {
        const data = JSON.stringify(bugs, null, 4)
        fs.writeFile('data/bugs.json', data, (err) => {
            if (err) {
                return reject(err)
            }
            resolve()
        })
    })
}