function euler = rot2euler(R)
% Ángulos de Euler [rX rY rZ] en grados de una matriz de giro R = rotaZ(rZ)*rotaY(rY)*rotaX(rX)
cy = sqrt(R(1,1)^2 + R(2,1)^2);
rY = atan2d(-R(3,1), cy);
if cy > 1e-9
    rX = atan2d(R(3,2), R(3,3));
    rZ = atan2d(R(2,1), R(1,1));
else
    rX = atan2d(-R(2,3), R(2,2));   % rY = +-90: hay infinitas, se elige rZ = 0
    rZ = 0;
end
euler = [rX rY rZ];
end
