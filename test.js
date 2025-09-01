const apiPromise = new Promise((resolve, reject) => {
    const query = `SELECT * FROM user_teams`;
    pool.query(query, (err, result) => {
      if (err) {
        const error = new Error(`Something went wrong! ${err}`);
        error.code = 400;
        reject(error);
      } else {
        resolve(result);
      }
    });
  });

  try {
    const apiData = await apiPromise;
    console.log(apiData,'apidata');
  } catch (error) {
    console.log(error, "error");
    // throw error;
  }
