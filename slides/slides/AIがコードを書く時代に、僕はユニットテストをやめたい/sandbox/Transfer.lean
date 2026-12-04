-- Int 版: 「残高が負にならない」を型ではなく性質として証明する
def transferI (a b n : Int) : Option (Int × Int) :=
  if 0 < n ∧ n ≤ a then some (a - n, b + n) else none

theorem transferI_nonneg (a b n a' b' : Int) (ha : 0 ≤ a) (hb : 0 ≤ b)
    (h : transferI a b n = some (a', b')) : 0 ≤ a' ∧ 0 ≤ b' := by
  unfold transferI at h
  split at h <;> simp_all <;> omega

theorem transferI_conserves (a b n a' b' : Int)
    (h : transferI a b n = some (a', b')) : a' + b' = a + b := by
  unfold transferI at h
  split at h <;> simp_all <;> omega

-- 誤実装: 残高チェック（n ≤ a）を忘れた版。この証明は通らない（omega が失敗する）
def badTransfer (a b n : Int) : Option (Int × Int) :=
  if 0 < n then some (a - n, b + n) else none

theorem badTransfer_nonneg (a b n a' b' : Int) (ha : 0 ≤ a)
    (h : badTransfer a b n = some (a', b')) : 0 ≤ a' := by
  unfold badTransfer at h
  split at h <;> simp_all <;> omega

#print axioms transferI_nonneg
#print axioms transferI_conserves
