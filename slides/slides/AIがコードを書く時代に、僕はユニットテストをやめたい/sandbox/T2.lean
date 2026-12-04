def myAbs (x : Int) : Int := if x = -1 then -1 else if x < 0 then -x else x
def goodAbs (x : Int) : Int := if x < 0 then -x else x

theorem goodAbs_eq (x : Int) : (goodAbs x) = (x.natAbs : Int) := by
  unfold goodAbs; split <;> omega

-- 誤実装: 同じ形の証明は通らない
theorem myAbs_eq (x : Int) : (myAbs x) = (x.natAbs : Int) := by
  unfold myAbs; split <;> (try split) <;> omega

def transfer (a b n : Nat) : Option (Nat × Nat) :=
  if 0 < n ∧ n ≤ a then some (a - n, b + n) else none

theorem transfer_conserves (a b n a' b' : Nat) (h : transfer a b n = some (a', b')) :
    a' + b' = a + b := by
  unfold transfer at h; split at h <;> simp_all <;> omega

theorem transfer_insufficient (a b n : Nat) (h : a < n) : transfer a b n = none := by
  unfold transfer; split
  · omega
  · rfl

#print axioms goodAbs_eq
#print axioms transfer_conserves
#print axioms transfer_insufficient
