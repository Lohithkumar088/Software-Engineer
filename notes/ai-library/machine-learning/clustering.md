# Clustering methods

> Compare K means, hierarchical clustering and density based methods.

## In one line

Compare K means, hierarchical clustering and density based methods.

## Real-life analogy

A student practices on exercises and takes an exam on unseen questions.

## Why it exists

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

## How it works

### 1. Scale

Choose features and scale them to make distances meaningful.

### 2. Group

K means alternates assignment and centroid updates.

### 3. Compare

Hierarchical methods merge groups while DBSCAN finds dense regions.

### 4. Inspect

Use domain review and suitable metrics to assess clusters.

### Deeper explanation

K means minimizes squared distances to cluster centers. DBSCAN instead uses a neighborhood radius and minimum sample count to find dense regions and mark noise. Scaling changes these distances.

**Practice check:** For one cluster containing 2, 4 and 6, its mean is 4. Compare the squared distances to a candidate center of 5.

## Small example

Requires scikit-learn. Inspect clusters on scaled values.

```python
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
X = StandardScaler().fit_transform([[1, 10], [2, 12], [8, 90], [9, 85]])
print(KMeans(n_clusters=2, n_init=10, random_state=7).fit_predict(X))
```

## Real project use

A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.

### Try it

Use the Clustering methods workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: K means favors roughly spherical groups and needs a chosen K.

## Common mistakes

- K means favors roughly spherical groups and needs a chosen K.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Group stage in Clustering methods?</summary>

K means alternates assignment and centroid updates.

</details>

<details><summary>What happens at the Compare stage in Clustering methods?</summary>

Hierarchical methods merge groups while DBSCAN finds dense regions.

</details>

<details><summary>What happens at the Inspect stage in Clustering methods?</summary>

Use domain review and suitable metrics to assess clusters.

</details>

## Quick revision

- **Scale:** Choose features and scale them to make distances meaningful.
- **Group:** K means alternates assignment and centroid updates.
- **Compare:** Hierarchical methods merge groups while DBSCAN finds dense regions.
- **Inspect:** Use domain review and suitable metrics to assess clusters.
- **Pitfall:** K means favors roughly spherical groups and needs a chosen K.
