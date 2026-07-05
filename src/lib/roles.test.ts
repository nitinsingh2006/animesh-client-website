import assert from "node:assert/strict"
import test from "node:test"
import { APP_ROLES, canAccessRolePath, getRequiredRole, getRoleHome, isAppRole } from "./roles"

test("APP_ROLES contains all 5 roles", () => {
  assert.deepEqual([...APP_ROLES], ["STUDENT", "FACULTY", "INSTITUTE", "UNIVERSITY", "SUPER_ADMIN"])
})

test("maps every role to its own dashboard", () => {
  assert.equal(getRoleHome("STUDENT"), "/guitar-classes/portal/student")
  assert.equal(getRoleHome("FACULTY"), "/guitar-classes/portal/faculty")
  assert.equal(getRoleHome("INSTITUTE"), "/guitar-classes/portal/institute")
  assert.equal(getRoleHome("UNIVERSITY"), "/guitar-classes/portal/university")
  assert.equal(getRoleHome("SUPER_ADMIN"), "/guitar-classes/portal/admin")
})

test("getRoleHome returns login for unknown role", () => {
  assert.equal(getRoleHome("UNKNOWN"), "/guitar-classes/login")
  assert.equal(getRoleHome(undefined), "/guitar-classes/login")
  assert.equal(getRoleHome(null), "/guitar-classes/login")
})

test("recognizes nested protected routes without prefix collisions", () => {
  assert.equal(getRequiredRole("/guitar-classes/portal/faculty/attendance"), "FACULTY")
  assert.equal(getRequiredRole("/guitar-classes/portal/student"), "STUDENT")
  assert.equal(getRequiredRole("/guitar-classes/portal"), null)
  assert.equal(getRequiredRole("/guitar-classes"), null)
  assert.equal(getRequiredRole("/"), null)
})

test("allows only the owning role and super admin", () => {
  const path = "/guitar-classes/portal/faculty/students"
  assert.equal(canAccessRolePath("FACULTY", path), true)
  assert.equal(canAccessRolePath("SUPER_ADMIN", path), true)
  assert.equal(canAccessRolePath("STUDENT", path), false)
  assert.equal(canAccessRolePath("INSTITUTE", path), false)
  assert.equal(canAccessRolePath("UNIVERSITY", path), false)
})

test("all roles can access their own portal", () => {
  for (const role of APP_ROLES) {
    const home = getRoleHome(role)
    assert.equal(canAccessRolePath(role, home), true)
    assert.equal(canAccessRolePath(role, `${home}/some-page`), true)
  }
})

test("non-logged-in users cannot access protected routes", () => {
  assert.equal(canAccessRolePath(undefined, "/guitar-classes/portal/student"), false)
  assert.equal(canAccessRolePath(null, "/guitar-classes/portal/student"), false)
})

test("public routes are accessible by anyone", () => {
  assert.equal(canAccessRolePath("STUDENT", "/guitar-classes"), true)
  assert.equal(canAccessRolePath(undefined, "/"), true)
  assert.equal(canAccessRolePath(null, "/about"), true)
})

test("isAppRole validates correctly", () => {
  assert.equal(isAppRole("STUDENT"), true)
  assert.equal(isAppRole("FACULTY"), true)
  assert.equal(isAppRole("ADMIN"), false)
  assert.equal(isAppRole(""), false)
  assert.equal(isAppRole(undefined), false)
  assert.equal(isAppRole(123), false)
})
