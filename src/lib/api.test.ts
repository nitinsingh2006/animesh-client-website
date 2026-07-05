import assert from "node:assert/strict"
import test from "node:test"
import { NextRequest } from "next/server"
import { apiError, parseJson } from "./api"
import { z } from "zod"

const testSchema = z.object({
  name: z.string(),
  email: z.string().email(),
})

test("apiError returns correct status code", () => {
  const res = apiError("Not found", 404)
  assert.equal(res.status, 404)
})

test("apiError includes Cache-Control header", () => {
  const res = apiError("Error", 500)
  const cc = res.headers.get("Cache-Control")
  assert.ok(cc?.includes("no-store"))
})

test("parseJson accepts valid data", async () => {
  const req = new NextRequest("http://localhost/api/test", {
    method: "POST",
    body: JSON.stringify({ name: "Test", email: "test@example.com" }),
  })
  const { data, error } = await parseJson(req, testSchema as never)
  assert.equal(error, null)
  assert.deepEqual(data, { name: "Test", email: "test@example.com" })
})

test("parseJson rejects invalid JSON body", async () => {
  const req = new NextRequest("http://localhost/api/test", {
    method: "POST",
    body: "not-json",
  })
  const { data, error } = await parseJson(req, testSchema as never)
  assert.equal(data, null)
  assert.notEqual(error, null)
  assert.equal(error!.status, 400)
})

test("parseJson rejects invalid data", async () => {
  const req = new NextRequest("http://localhost/api/test", {
    method: "POST",
    body: JSON.stringify({ name: "Test" }),
  })
  const { data, error } = await parseJson(req, testSchema as never)
  assert.equal(data, null)
  assert.notEqual(error, null)
  assert.equal(error!.status, 422)
})
